"use client";

/* eslint-disable @next/next/no-img-element -- These gallery images are browser-local FileReader data URLs from the IndexedDB preview flow; they are rendered directly instead of being sent to the remote image optimizer. */

import Link from "next/link";
import PropertyFieldSheet from "./PropertyFieldSheet";
import { deletePreviewProperty as deletePreviewPropertyFromStorage, getPreviewStorageStatus as getPreviewStorageStatusFromStorage, loadPreviewProperties as loadPreviewPropertiesFromStorage, replacePreviewProperties as replacePreviewPropertiesInStorage, requestPreviewStoragePersistence as requestPreviewStoragePersistenceFromStorage, savePreviewProperty as savePreviewPropertyToStorage, type PreviewStorageStatus } from "@/lib/property-preview-storage";
import type { EditorialReviewStatus, Operation, PropertyDetails, PropertyListing, PropertyStatus, PropertyType } from "@/lib/property-listing";
import { portfolioShowcaseProperties } from "@/lib/portfolio-showcase-data";
import { getPortfolioQualityRecommendations, getPortfolioReadinessIssues } from "@/lib/portfolio-readiness";
import { createPortfolioIdentity, ensurePortfolioIdentity } from "@/lib/portfolio-identity";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";

const PropertyLocationMap = dynamic(() => import("@/components/map/MapCanvas"), {
  ssr: false,
  loading: () => <div className="yd-map-loading">Harita yükleniyor...</div>,
});

const DEFAULT_MAP_CENTER: [number, number] = [41.0055, 39.7301];

type Section = "overview" | "properties" | "quality" | "create" | "field-sheet" | "requests" | "settings";
type PreviewProperty = PropertyListing;

// YD_LEAD_PREVIEW_V1 - yalnizca temsili basvuru verileri
 type LeadCategory = "Mülk arıyorum" | "Mülkümü satmak istiyorum" | "Ücretsiz değerleme";
 type LeadStatus = "Yeni" | "İletişim kuruldu" | "Takipte" | "Tamamlandı";
 type PreviewLead = {
   id: number;
   name: string;
   phone: string;
   category: LeadCategory;
   propertyType: string;
   district: string;
   createdAt: string;
   status: LeadStatus;
   summary: string;
 };
type DetailField = { key: string; label: string; placeholder: string };
type PhotoResolutionDiagnostics = { status: "checking" | "complete"; lowResolutionIndexes: number[]; unreadableIndexes: number[] };

const initialProperties: PreviewProperty[] = portfolioShowcaseProperties.map((property, index) => ({
  id: index + 1,
  title: property.title,
  type: property.category,
  operation: property.operation,
  location: property.location,
  price: "Belirtilmedi",
  area: "—",
  status: "Tasarım örneği",
  description: property.summary,
  photos: property.gallery.map((image) => image.url),
  coverIndex: 0,
}));

const initialLeads: PreviewLead[] = [
  { id: 101, name: "Örnek Başvuru 01", phone: "05XX XXX XX 01", category: "Mülk arıyorum", propertyType: "Konut", district: "Ortahisar", createdAt: "26.12.2026", status: "Yeni", summary: "3+1 konut arayışı için oluşturulmuş temsili başvuru. Bütçe ve mahalle tercihleri örnek veridir." },
  { id: 102, name: "Örnek Başvuru 02", phone: "05XX XXX XX 02", category: "Mülkümü satmak istiyorum", propertyType: "Arsa", district: "Akçaabat", createdAt: "25.12.2026", status: "İletişim kuruldu", summary: "Arsa satış talebini göstermek için oluşturulmuş temsili başvuru. Gerçek kişi veya iletişim bilgisi içermez." },
  { id: 103, name: "Örnek Başvuru 03", phone: "05XX XXX XX 03", category: "Ücretsiz değerleme", propertyType: "Müstakil", district: "Yomra", createdAt: "24.12.2026", status: "Takipte", summary: "Müstakil gayrimenkul ön değerlendirme sürecini göstermek için oluşturulmuş temsili başvuru." },
];
const navigation: { id: Section; label: string; symbol: string }[] = [
  { id: "overview", label: "Genel bakış", symbol: "⌂" },
  { id: "properties", label: "Portföyler", symbol: "▤" },
  { id: "quality", label: "Kalite kontrolü", symbol: "✓" },
  { id: "create", label: "Yeni portföy", symbol: "+" },
  { id: "field-sheet", label: "Saha bilgi formu", symbol: "▧" },
  { id: "requests", label: "Başvurular", symbol: "↗" },
  { id: "settings", label: "Site ayarları", symbol: "⚙" },
];

const detailFields: Record<PropertyType, DetailField[]> = {
  Konut: [
    { key: "rooms", label: "Oda sayısı", placeholder: "Örn. 3+1" },
    { key: "grossNet", label: "Brüt / net alan", placeholder: "Örn. 160 / 140 m²" },
    { key: "buildingAge", label: "Bina yaşı", placeholder: "Örn. 5" },
    { key: "floor", label: "Bulunduğu kat", placeholder: "Örn. 4" },
    { key: "totalFloors", label: "Kat sayısı", placeholder: "Örn. 8" },
    { key: "heating", label: "Isıtma", placeholder: "Örn. Doğalgaz kombi" },
    { key: "bathrooms", label: "Banyo sayısı", placeholder: "Örn. 2" },
    { key: "balcony", label: "Balkon", placeholder: "Örn. Var / 2 adet" },
    { key: "parking", label: "Otopark", placeholder: "Örn. Açık otopark" },
    { key: "furnished", label: "Eşya durumu", placeholder: "Örn. Eşyasız" },
  ],
  "Müstakil": [
    { key: "rooms", label: "Oda sayısı", placeholder: "Örn. 5+1" },
    { key: "grossNet", label: "Brüt / net kapalı alan", placeholder: "Örn. 280 / 245 m²" },
    { key: "landArea", label: "Arsa alanı", placeholder: "Örn. 450 m²" },
    { key: "floors", label: "Kat sayısı", placeholder: "Örn. 3" },
    { key: "buildingAge", label: "Bina yaşı", placeholder: "Örn. 2" },
    { key: "heating", label: "Isıtma", placeholder: "Örn. Yerden ısıtma" },
    { key: "bathrooms", label: "Banyo sayısı", placeholder: "Örn. 3" },
    { key: "garden", label: "Bahçe", placeholder: "Örn. Özel bahçe" },
    { key: "pool", label: "Havuz", placeholder: "Örn. Var / Yok" },
    { key: "parking", label: "Otopark", placeholder: "Örn. Kapalı otopark" },
  ],
  Arsa: [
    { key: "landArea", label: "Parsel alanı", placeholder: "Örn. 620 m²" },
    { key: "zoning", label: "İmar durumu", placeholder: "Örn. Konut alanı" },
    { key: "taks", label: "TAKS", placeholder: "Örn. 0.20" },
    { key: "kaks", label: "KAKS / emsal", placeholder: "Örn. 0.80" },
    { key: "parcel", label: "Ada / parsel", placeholder: "Örn. 123 / 7" },
    { key: "road", label: "Yol durumu", placeholder: "Örn. Kadastro yoluna cepheli" },
    { key: "frontage", label: "Cephe bilgisi", placeholder: "Örn. 22 m" },
    { key: "infrastructure", label: "Altyapı", placeholder: "Örn. Elektrik ve su mevcut" },
    { key: "titleDeed", label: "Tapu durumu", placeholder: "Örn. Müstakil tapu" },
  ],
  Ticari: [
    { key: "commercialType", label: "Ticari kullanım türü", placeholder: "Örn. Ofis / mağaza / depo" },
    { key: "grossNet", label: "Brüt / net alan", placeholder: "Örn. 220 / 195 m²" },
    { key: "buildingAge", label: "Bina yaşı", placeholder: "Örn. 8" },
    { key: "floor", label: "Bulunduğu kat", placeholder: "Örn. Giriş" },
    { key: "floors", label: "Kat sayısı", placeholder: "Örn. 1" },
    { key: "heating", label: "Isıtma / soğutma", placeholder: "Örn. Merkezi sistem" },
    { key: "frontage", label: "Cadde cephesi", placeholder: "Örn. 12 m vitrin" },
    { key: "parking", label: "Otopark", placeholder: "Örn. Mevcut" },
  ],
};

const emptyDraft = {
  title: "",
  type: "Konut" as PropertyType,
  operation: "Satılık" as Operation,
  location: "",
  neighborhood: "",
  latitude: "",
  longitude: "",
  price: "",
  area: "",
  description: "",
  details: {} as PropertyDetails,
};

const MAX_PHOTO_COUNT = 8;
const MAX_PHOTO_FILE_SIZE = 8 * 1024 * 1024;
const MAX_TOTAL_PHOTO_SIZE = 32 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

async function readImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => typeof reader.result === "string" ? resolve(reader.result) : reject(new Error("Görsel okunamadı."));
    reader.onerror = () => reject(new Error("Görsel okunamadı."));
    reader.readAsDataURL(file);
  });
}

function readImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const dimensions = { width: image.naturalWidth, height: image.naturalHeight };
      URL.revokeObjectURL(objectUrl);
      if (dimensions.width > 0 && dimensions.height > 0) resolve(dimensions);
      else reject(new Error("Görsel boyutları okunamadı."));
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Görsel boyutları okunamadı."));
    };
    image.src = objectUrl;
  });
}

function readStoredImageDimensions(source: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      const dimensions = { width: image.naturalWidth, height: image.naturalHeight };
      if (dimensions.width > 0 && dimensions.height > 0) resolve(dimensions);
      else reject(new Error("Görsel boyutları okunamadı."));
    };
    image.onerror = () => reject(new Error("Görsel boyutları okunamadı."));
    image.src = source;
  });
}

function formatPortfolioTimestamp(value?: string): string {
  if (!value) return "—";
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return "—";
  return new Intl.DateTimeFormat("tr-TR", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

function formatStorageBytes(bytes: number | null): string {
  if (bytes === null || !Number.isFinite(bytes) || bytes < 0) return "Bilinmiyor";
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  const units = ["KB", "MB", "GB", "TB"];
  const exponent = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length);
  return `${(bytes / 1024 ** exponent).toFixed(1)} ${units[exponent - 1]}`;
}

function createPreviewPropertyId(existingIds: number[]): number | null {
  if (typeof crypto === "undefined" || typeof crypto.getRandomValues !== "function") return null;
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const values = new Uint32Array(2);
    crypto.getRandomValues(values);
    const id = (values[0] & 0x001fffff) * 0x100000000 + values[1];
    if (Number.isSafeInteger(id) && id > 4 && !existingIds.includes(id)) return id;
  }
  return null;
}
function estimateStoredPhotoBytes(photo: string): number {
  return Math.ceil(photo.length * 0.75);
}

function normalizePortfolioWorkflow(property: PreviewProperty): PreviewProperty {
  const normalized = ensurePortfolioIdentity(property);
  const mustReturnToDraft = normalized.status === "Yayına hazır (önizleme)"
    && (normalized.editorialReviewStatus !== "İçerik kontrol edildi"
      || getPortfolioReadinessIssues(normalized).length > 0);

  return mustReturnToDraft ? { ...normalized, status: "Taslak" } : normalized;
}

function isValidPortfolioTimestamp(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)) return false;
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString() === value;
}

function isBackupRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePortfolioBackup(value: unknown): PreviewProperty[] | null {
  if (!isBackupRecord(value)
    || value.format !== "yesa-realty-portfolio-backup"
    || value.version !== 1
    || !Array.isArray(value.properties)
    || value.properties.length === 0) return null;

  const ids = new Set<number>();
  const restored: PreviewProperty[] = [];

  for (const item of value.properties) {
    if (!isBackupRecord(item)) return null;
    const { id, title, type, operation, location, district, neighborhood, price, area, status, description, details, photos, coverIndex, latitude, longitude, slug, listingCode, createdAt, updatedAt, editorialReviewStatus, editorialReviewAt, editorialReviewNote } = item;
    if (!Number.isSafeInteger(id) || (id as number) <= 4 || ids.has(id as number)) return null;
    if (typeof title !== "string" || title.trim().length < 1 || title.length > 90) return null;
    if (slug !== undefined && (typeof slug !== "string" || slug.length > 160 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))) return null;
    if (listingCode !== undefined && (typeof listingCode !== "string" || listingCode.length > 40 || !/^YESA-[A-Z0-9]+$/.test(listingCode))) return null;
    if (createdAt !== undefined && !isValidPortfolioTimestamp(createdAt)) return null;
    if (updatedAt !== undefined && !isValidPortfolioTimestamp(updatedAt)) return null;
    if (editorialReviewStatus !== undefined && !["Bekliyor", "İçerik kontrol edildi", "Düzeltme gerekli"].includes(String(editorialReviewStatus))) return null;
    if (editorialReviewAt !== undefined && !isValidPortfolioTimestamp(editorialReviewAt)) return null;
    if (editorialReviewNote !== undefined && (typeof editorialReviewNote !== "string" || editorialReviewNote.length > 600)) return null;
    if (editorialReviewStatus !== undefined && editorialReviewStatus !== "Bekliyor" && editorialReviewAt === undefined) return null;
    if (!["Konut", "Müstakil", "Arsa", "Ticari"].includes(String(type))) return null;
    if (operation !== "Satılık" && operation !== "Kiralık") return null;
    if (typeof location !== "string" || location.trim().length < 1 || location.length > 242) return null;
    if (district !== undefined && (typeof district !== "string" || district.length > 120)) return null;
    if (neighborhood !== undefined && (typeof neighborhood !== "string" || neighborhood.length > 120)) return null;
    if (typeof price !== "string" || price.length > 80 || typeof area !== "string" || area.length > 80) return null;
    if (status !== "Taslak" && status !== "Yayına hazır (önizleme)") return null;
    if (description !== undefined && (typeof description !== "string" || description.length > 1500)) return null;
    if (details !== undefined) {
      if (!isBackupRecord(details) || Object.keys(details).length > 50
        || Object.entries(details).some(([key, entry]) => key.length > 80 || typeof entry !== "string" || entry.length > 500)) return null;
    }
    if (photos !== undefined && (!Array.isArray(photos) || photos.length > MAX_PHOTO_COUNT
      || photos.some((photo) => typeof photo !== "string"
        || !/^data:image\/(jpeg|png|webp);base64,/i.test(photo)))) return null;
    const photoList = (photos ?? []) as string[];
    if (photoList.some((photo) => estimateStoredPhotoBytes(photo) > MAX_PHOTO_FILE_SIZE)
      || photoList.reduce((total, photo) => total + estimateStoredPhotoBytes(photo), 0) > MAX_TOTAL_PHOTO_SIZE) return null;
    if (coverIndex !== undefined && (!Number.isInteger(coverIndex) || (coverIndex as number) < 0
      || (photoList.length === 0 ? coverIndex !== 0 : (coverIndex as number) >= photoList.length))) return null;
    if ((latitude === undefined) !== (longitude === undefined)) return null;
    if (latitude !== undefined && (typeof latitude !== "number" || !Number.isFinite(latitude) || latitude < -90 || latitude > 90)) return null;
    if (longitude !== undefined && (typeof longitude !== "number" || !Number.isFinite(longitude) || longitude < -180 || longitude > 180)) return null;

    ids.add(id as number);
    const identity = createPortfolioIdentity(title, id as number);
    restored.push({
      id: id as number,
      slug: typeof slug === "string" ? slug : identity.slug,
      listingCode: typeof listingCode === "string" ? listingCode : identity.listingCode,
      ...(typeof createdAt === "string" ? { createdAt } : {}),
      ...(typeof updatedAt === "string" ? { updatedAt } : {}),
      ...(typeof editorialReviewStatus === "string" ? { editorialReviewStatus: editorialReviewStatus as EditorialReviewStatus } : {}),
      ...(typeof editorialReviewAt === "string" ? { editorialReviewAt } : {}),
      ...(typeof editorialReviewNote === "string" ? { editorialReviewNote } : {}),
      title,
      type: type as PropertyType,
      operation,
      location,
      ...(district === undefined ? {} : { district }),
      ...(neighborhood === undefined ? {} : { neighborhood }),
      price,
      area,
      status,
      ...(description === undefined ? {} : { description }),
      ...(details === undefined ? {} : { details: details as PropertyDetails }),
      ...(photoList.length === 0 ? {} : { photos: photoList, coverIndex: (coverIndex as number | undefined) ?? 0 }),
      ...(latitude === undefined ? {} : { latitude }),
      ...(longitude === undefined ? {} : { longitude }),
    });
  }

  return restored;
}



export default function YonetimPage() {
  const [section, setSection] = useState<Section>("overview");
  const [properties, setProperties] = useState<PreviewProperty[]>(initialProperties);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Tümü");
  const [statusFilter, setStatusFilter] = useState("Tüm durumlar");
  const [qualityFilter, setQualityFilter] = useState<"Tümü" | "Eksik bilgiler" | "Bilgiler tamam" | "İyileştirme önerisi" | "Kontrol bekliyor" | "İçerik kontrol edildi" | "Düzeltme gerekli">("Tümü");
  const [reviewNoteDrafts, setReviewNoteDrafts] = useState<Record<number, string>>({});
  const [photoResolutionDiagnostics, setPhotoResolutionDiagnostics] = useState<Record<number, PhotoResolutionDiagnostics>>({});
  const [browserStorageStatus, setBrowserStorageStatus] = useState<PreviewStorageStatus | null>(null);
  const [browserStorageLoading, setBrowserStorageLoading] = useState(false);
  const [browserStorageRequesting, setBrowserStorageRequesting] = useState(false);
  const [draft, setDraft] = useState(emptyDraft);
  const [photos, setPhotos] = useState<string[]>([]);
  const [coverIndex, setCoverIndex] = useState(0);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [notice, setNotice] = useState("");
  // YD_LEAD_PREVIEW_V1
  const [leads, setLeads] = useState<PreviewLead[]>(initialLeads);
  const [leadCategoryFilter, setLeadCategoryFilter] = useState<LeadCategory | "Tümü">("Tümü");
  const [leadStatusFilter, setLeadStatusFilter] = useState<LeadStatus | "Tümü">("Tümü");
  const [leadSearch, setLeadSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<PreviewLead | null>(null);
  const leadModalRef = useRef<HTMLElement | null>(null);
  const leadModalCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const leadModalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const leadModalIsOpen = selectedLead !== null;
  const backupFileInputRef = useRef<HTMLInputElement | null>(null);
  const photoSelectionInProgressRef = useRef(false);
  const photoSelectionSessionRef = useRef(0);
  const saveInProgressRef = useRef(false);

  useEffect(() => {
    if (!leadModalIsOpen) return;

    const modal = leadModalRef.current;
    if (!modal) return;
    const modalElement: HTMLElement = modal;

    leadModalCloseButtonRef.current?.focus();

    function keepLeadModalFocus(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setSelectedLead(null);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = Array.from(
        modalElement.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      );

      if (focusable.length === 0) {
        event.preventDefault();
        modalElement.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const focusIsOutside = !modalElement.contains(document.activeElement);

      if (focusIsOutside) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    modalElement.addEventListener("keydown", keepLeadModalFocus);
    return () => {
      modalElement.removeEventListener("keydown", keepLeadModalFocus);
      leadModalTriggerRef.current?.focus();
    };
  }, [leadModalIsOpen]);

  useEffect(() => {
    let cancelled = false;

    void loadPreviewPropertiesFromStorage<PreviewProperty>()
      .then((storedProperties) => {
        if (cancelled) return;
        const normalizedEntries = storedProperties.map((stored) => ({
          stored,
          normalized: normalizePortfolioWorkflow(stored),
        }));
        const normalizedProperties = normalizedEntries.map(({ normalized }) => normalized);
        const migratedProperties = normalizedEntries
          .filter(({ stored, normalized }) => stored.status !== normalized.status)
          .map(({ normalized }) => normalized);
        setProperties([...normalizedProperties, ...initialProperties]);
        if (migratedProperties.length > 0) {
          void Promise.all(migratedProperties.map(savePreviewPropertyToStorage)).catch((error) => {
            console.error("YESA Realty portfolio workflow migration error:", error);
            if (!cancelled) setNotice("Eski hazır kayıtlar taslağa alındı ancak değişiklik tarayıcıya kaydedilemedi. Depolama alanını kontrol edin.");
          });
        }
      })
      .catch((error) => {
        console.error("YESA Realty saved portfolio loading error:", error);
        if (!cancelled) setNotice("Bu tarayıcıdaki kayıtlar yüklenemedi. Tarayıcı depolama alanını kontrol edin.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (section !== "quality") return;

    let cancelled = false;
    const candidates = properties.filter(
      (property) => property.status !== "Tasarım örneği" && (property.photos?.length ?? 0) > 0,
    );

    const checkingDiagnostics = Object.fromEntries(
      candidates.map((property) => [property.id, {
        status: "checking" as const,
        lowResolutionIndexes: [],
        unreadableIndexes: [],
      }]),
    );

    async function scanPhotoResolutions() {
      for (const property of candidates) {
        const lowResolutionIndexes: number[] = [];
        const unreadableIndexes: number[] = [];
        const photosToCheck = property.photos ?? [];

        for (let index = 0; index < photosToCheck.length; index += 1) {
          if (cancelled) return;

          try {
            const { width, height } = await readStoredImageDimensions(photosToCheck[index]);
            if (Math.min(width, height) < 800 || Math.max(width, height) < 1200) {
              lowResolutionIndexes.push(index);
            }
          } catch {
            unreadableIndexes.push(index);
          }
        }

        if (!cancelled) {
          setPhotoResolutionDiagnostics((current) => ({
            ...current,
            [property.id]: {
              status: "complete",
              lowResolutionIndexes,
              unreadableIndexes,
            },
          }));
        }
      }
    }

    void Promise.resolve().then(() => {
      if (cancelled) return;
      setPhotoResolutionDiagnostics(checkingDiagnostics);
      return scanPhotoResolutions();
    });
    return () => {
      cancelled = true;
    };
  }, [properties, section]);

  async function refreshBrowserStorageStatus() {
    setBrowserStorageLoading(true);
    try {
      const status = await getPreviewStorageStatusFromStorage();
      setBrowserStorageStatus(status);
    } catch (error) {
      console.error("YESA Realty browser storage status error:", error);
      setBrowserStorageStatus({ supported: false, persisted: null, usage: null, quota: null });
    } finally {
      setBrowserStorageLoading(false);
    }
  }

  async function requestBrowserStoragePersistence() {
    setBrowserStorageRequesting(true);
    try {
      const granted = await requestPreviewStoragePersistenceFromStorage();
      await refreshBrowserStorageStatus();
      setNotice(granted === true
        ? "Tarayıcı bu site için kalıcı depolama isteğini kabul etti. Bu durum kullanıcının elle veri silmesini engellemez; düzenli JSON yedeği almaya devam edin."
        : granted === false
          ? "Tarayıcı kalıcı depolama isteğini kabul etmedi. Veriler otomatik temizleme riskine karşı korunmuyor; düzenli JSON yedeği alın."
          : "Bu tarayıcı kalıcı depolama isteğini desteklemiyor. Düzenli JSON yedeği alın.");
    } catch (error) {
      console.error("YESA Realty browser storage persistence request error:", error);
      setNotice("Tarayıcı depolama koruması isteği tamamlanamadı. JSON yedeği alarak devam edin.");
    } finally {
      setBrowserStorageRequesting(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    void getPreviewStorageStatusFromStorage()
      .then((status) => { if (!cancelled) setBrowserStorageStatus(status); })
      .catch((error) => {
        console.error("YESA Realty browser storage status error:", error);
        if (!cancelled) setBrowserStorageStatus({ supported: false, persisted: null, usage: null, quota: null });
      });
    return () => { cancelled = true; };
  }, [properties]);

  const visibleProperties = useMemo(() => {
    const term = search.trim().toLocaleLowerCase("tr-TR");
    return properties.filter((property) => {
      const matchesTerm = !term || `${property.title} ${property.location} ${property.type} ${property.operation}`.toLocaleLowerCase("tr-TR").includes(term);
      const matchesType = filter === "Tümü" || property.type === filter;
      const matchesStatus = statusFilter === "Tüm durumlar" || property.status === statusFilter;
      return matchesTerm && matchesType && matchesStatus;
    });
  }, [properties, search, filter, statusFilter]);

  // YD_LEAD_PREVIEW_V1
  const visibleLeads = useMemo(() => {
    const term = leadSearch.trim().toLocaleLowerCase("tr-TR");
    return leads.filter((lead) => {
      const matchesTerm = !term || `${lead.name} ${lead.phone} ${lead.district} ${lead.propertyType}`.toLocaleLowerCase("tr-TR").includes(term);
      const matchesCategory = leadCategoryFilter === "Tümü" || lead.category === leadCategoryFilter;
      const matchesStatus = leadStatusFilter === "Tümü" || lead.status === leadStatusFilter;
      return matchesTerm && matchesCategory && matchesStatus;
    });
  }, [leads, leadSearch, leadCategoryFilter, leadStatusFilter]);

  function updateLeadStatus(id: number, status: LeadStatus) {
    setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead));
    setSelectedLead((current) => current?.id === id ? { ...current, status } : current);
  }

  function removePreviewLead(id: number) {
    setLeads((current) => current.filter((lead) => lead.id !== id));
    setSelectedLead((current) => current?.id === id ? null : current);
    setNotice("Temsili başvuru yalnızca bu oturumun önizlemesinden kaldırıldı.");
  }

  function openLeadDetails(lead: PreviewLead, trigger: HTMLButtonElement) {
    leadModalTriggerRef.current = trigger;
    setSelectedLead(lead);
  }

  function exportPortfolioBackup() {
    const exportable = properties.filter((property) => property.status !== "Tasarım örneği");
    if (exportable.length === 0) {
      setNotice("Yedeklenecek yerel portföy kaydı bulunamadı.");
      return;
    }

    const backup = {
      format: "yesa-realty-portfolio-backup",
      version: 1,
      exportedAt: new Date().toISOString(),
      properties: exportable.map((property) => {
        const identity = createPortfolioIdentity(property.title, property.id);
        return {
          ...property,
          slug: property.slug ?? identity.slug,
          listingCode: property.listingCode ?? identity.listingCode,
        };
      }),
    };
    const blob = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `yesa-realty-portfoy-yedegi-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setNotice(`${exportable.length} yerel portföy kaydı fotoğrafları ve bilgileriyle JSON yedeğine aktarıldı.`);
  }

  async function handlePortfolioBackupImport(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (!file) return;

    try {
      if (file.size > 100 * 1024 * 1024) {
        setNotice("Yedek dosyası 100 MB sınırını aşıyor.");
        return;
      }

      const parsed: unknown = JSON.parse(await file.text());
      const parsedRestored = parsePortfolioBackup(parsed);
      if (!parsedRestored) {
        setNotice("Yedek dosyası doğrulanamadı. Dosya biçimi veya portföy verileri geçersiz.");
        return;
      }
      const restored = parsedRestored.map(normalizePortfolioWorkflow);
      const demotedToDraftCount = parsedRestored.filter(
        (property, index) => property.status !== restored[index].status,
      ).length;
      const currentLocalProperties = properties.filter((property) => property.status !== "Tasarım örneği");
      const currentIds = new Set(currentLocalProperties.map((property) => property.id));
      const matchingCount = restored.filter((property) => currentIds.has(property.id)).length;
      const incomingPhotoCount = restored.reduce((total, property) => total + (property.photos?.length ?? 0), 0);
      const incomingPhotoBytes = restored.reduce(
        (total, property) => total + (property.photos ?? []).reduce(
          (photoTotal, photo) => photoTotal + estimateStoredPhotoBytes(photo),
          0,
        ),
        0,
      );
      const currentPhotoCount = currentLocalProperties.reduce(
        (total, property) => total + (property.photos?.length ?? 0),
        0,
      );
      const currentBackupNote = currentLocalProperties.length > 0
        ? `\n\nGÜVENLİK: Mevcut ${currentLocalProperties.length} kaydın yedeği, geri yükleme öncesinde ayrıca JSON dosyası olarak indirilecek.`
        : "\n\nMevcut yerel portföy kaydı bulunmadığı için ek yedek indirilmeyecek.";
      const summary = [
        "YEDEK GERİ YÜKLEME ÖZETİ",
        "",
        `Yedek dosyası: ${file.name} (${formatStorageBytes(file.size)})`,
        `Geri yüklenecek portföy: ${restored.length}`,
        `Geri yüklenecek fotoğraf: ${incomingPhotoCount}`,
        `Fotoğrafların yaklaşık boyutu: ${formatStorageBytes(incomingPhotoBytes)}`,
        "",
        `Mevcut yerel portföy: ${currentLocalProperties.length}`,
        `Mevcut fotoğraf: ${currentPhotoCount}`,
        `Aynı kimlikle eşleşen kayıt: ${matchingCount}`,
        `Yedekte mevcut olmayan eski kayıt (kaldırılacak): ${currentLocalProperties.length - matchingCount}`,
        `Yedekte yeni olan kayıt: ${restored.length - matchingCount}`,
        "",
        "DİKKAT: Geri yükleme mevcut yerel portföy kayıtlarının tamamının yerini alır. Tasarım örnekleri korunur.",
        currentBackupNote,
        "",
        "Devam etmek istiyor musunuz?",
      ].join("\n");
      const confirmed = window.confirm(summary);
      if (!confirmed) return;

      // Keep a downloadable recovery copy of the current local records before replacing them.
      if (currentLocalProperties.length > 0) exportPortfolioBackup();

      await replacePreviewPropertiesInStorage(restored);
      setProperties([...restored, ...initialProperties]);
      setReviewNoteDrafts({});
      if (editingId !== null) resetDraft();
      setNotice(`${restored.length} portföy kaydı ve ${incomingPhotoCount} fotoğraf geri yüklendi. Mevcut kayıtların yedeği geri yükleme öncesinde indirildi.${demotedToDraftCount > 0 ? ` ${demotedToDraftCount} kayıt editoryal inceleme için taslağa alındı.` : ""}`);
    } catch (error) {
      console.error("YESA Realty portfolio backup restore error:", error);
      setNotice("Yedek geri yüklenemedi. Tarayıcı depolama alanında yeterli yer olduğundan emin olun.");
    } finally {
      input.value = "";
    }
  }

  function exportPreviewProperties() {
    const exportable = visibleProperties.filter((property) => property.status !== "Tasarım örneği");
    if (exportable.length === 0) {
      setNotice("Dışa aktarılacak yerel portföy kaydı bulunamadı. Tasarım örnekleri dışa aktarılmaz.");
      return;
    }

    const columns = [
      "Portföy kodu", "URL kısa adı", "Oluşturulma zamanı", "Son güncelleme",
      "Editoryal kontrol", "Kontrol tarihi", "Kontrol notu", "Başlık", "İşlem türü",
      "Gayrimenkul türü", "İlçe", "Mahalle", "Fiyat", "Alan", "Durum", "Açıklama",
      "Özellikler", "Enlem", "Boylam",
    ];
    const escapeCsv = (value: unknown) => {
      const text = value == null ? "" : typeof value === "string" ? value : String(value);
      // Prefix formula-like text cells so spreadsheet apps do not execute user-provided content.
      const safeText = typeof value === "string" && /^[\s\uFEFF]*[=+@-]/u.test(text)
        ? `'${text}`
        : text;
      return `"${safeText.replace(/"/g, '""')}"`;
    };
    const rows = exportable.map((property) => {
      const identity = createPortfolioIdentity(property.title, property.id);
      return [
        property.listingCode ?? identity.listingCode,
        property.slug ?? identity.slug,
        property.createdAt ?? "",
        property.updatedAt ?? "",
        property.editorialReviewStatus ?? "Bekliyor",
        property.editorialReviewAt ?? "",
        property.editorialReviewNote ?? "",
        property.title,
        property.operation,
        property.type,
        property.district ?? property.location,
        property.neighborhood ?? "",
        property.price,
        property.area,
        property.status,
        property.description ?? "",
        JSON.stringify(property.details ?? {}),
        property.latitude ?? "",
        property.longitude ?? "",
      ];
    });
    const csv = "\uFEFF" + [columns, ...rows].map((row) => row.map(escapeCsv).join(";")).join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `yesa-portfoy-onizleme-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setNotice(`${exportable.length} yerel portföy kaydı CSV olarak dışa aktarıldı. Fotoğraflar dosyaya dahil değildir.`);
  }

  function resetDraft() {
    photoSelectionSessionRef.current += 1;
    setDraft(emptyDraft);
    setPhotos([]);
    setCoverIndex(0);
    setEditingId(null);
  }

  function changeSection(next: Section) {
    setSection(next);
    setNotice("");
  }

  function openCreate() {
    resetDraft();
    setSection("create");
    setNotice("");
  }

  function updateDetail(key: string, value: string) {
    setDraft((current) => ({ ...current, details: { ...current.details, [key]: value } }));
  }

  function startEdit(property: PreviewProperty) {
    if (property.status === "Tasarım örneği") return;
    photoSelectionSessionRef.current += 1;
    setEditingId(property.id);
    setDraft({
      title: property.title,
      type: property.type,
      operation: property.operation,
      location: property.district ?? property.location,
      neighborhood: property.neighborhood ?? "",
      latitude: typeof property.latitude === "number" ? String(property.latitude) : "",
      longitude: typeof property.longitude === "number" ? String(property.longitude) : "",
      price: property.price === "Belirtilmedi" ? "" : property.price,
      area: property.area === "—" ? "" : property.area,
      description: property.description ?? "",
      details: { ...(property.details ?? {}) },
    });
    setPhotos([...(property.photos ?? [])]);
    setCoverIndex(property.coverIndex ?? 0);
    setSection("create");
    setNotice(`“${property.title}” düzenleme için açıldı. Kaydettiğiniz değişiklikler bu tarayıcının yerel kayıtlarında tutulur.`);
  }

  async function handlePhotoSelect(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const files = Array.from(input.files ?? []);

    if (photoSelectionInProgressRef.current) {
      setNotice("Devam eden fotoğraf okuma işlemi tamamlandıktan sonra yeniden fotoğraf seçebilirsiniz.");
      input.value = "";
      return;
    }
    if (!files.length) {
      input.value = "";
      return;
    }

    photoSelectionInProgressRef.current = true;
    const selectionSession = photoSelectionSessionRef.current;

    try {
      const remaining = Math.max(0, MAX_PHOTO_COUNT - photos.length);
      if (files.some((file) => !ALLOWED_PHOTO_TYPES.has(file.type))) {
        setNotice("Yalnızca JPG, PNG veya WebP fotoğrafları yükleyebilirsiniz.");
        return;
      }
      if (files.some((file) => file.size > MAX_PHOTO_FILE_SIZE)) {
        setNotice("Her fotoğraf en fazla 8 MB olabilir. Büyük görselleri küçültüp yeniden seçin.");
        return;
      }
      if (files.length > remaining) {
        setNotice(`En fazla ${MAX_PHOTO_COUNT} fotoğraf ekleyebilirsiniz. Şu anda ${remaining} fotoğraf daha ekleyebilirsiniz.`);
        return;
      }

      const currentBytes = photos.reduce((total, photo) => total + estimateStoredPhotoBytes(photo), 0);
      const selectedBytes = files.reduce((total, file) => total + file.size, 0);
      if (currentBytes + selectedBytes > MAX_TOTAL_PHOTO_SIZE) {
        setNotice("Bir portföyün toplam fotoğraf boyutu 32 MB'ı aşamaz. Daha küçük görseller seçin.");
        return;
      }

      const [loaded, dimensions] = await Promise.all([
        Promise.all(files.map(readImage)),
        Promise.all(files.map(readImageDimensions)),
      ]);
      if (selectionSession !== photoSelectionSessionRef.current) {
        setNotice("Form değiştiği için tamamlanmakta olan fotoğraf seçimi iptal edildi.");
        return;
      }
      setPhotos((current) => [...current, ...loaded]);
      if (photos.length === 0) setCoverIndex(0);
      const lowResolutionCount = dimensions.filter(({ width, height }) =>
        Math.min(width, height) < 800 || Math.max(width, height) < 1200
      ).length;
      setNotice(lowResolutionCount > 0
        ? `${loaded.length} fotoğraf önizlemeye eklendi. ${lowResolutionCount} fotoğraf 1200 × 800 px önerilen minimum çözünürlüğün altında; daha yüksek çözünürlüklü görsel kullanmanız önerilir. Fotoğraflar sunucuya yüklenmedi.`
        : `${loaded.length} fotoğraf önizlemeye eklendi. Çözünürlük kontrolü tamamlandı. Sunucuya yüklenmedi.`);
    } catch {
      setNotice("Fotoğraflardan biri okunamadı. Lütfen farklı görseller deneyin.");
    } finally {
      photoSelectionInProgressRef.current = false;
      input.value = "";
    }
  }

  function removePhoto(index: number) {
    setPhotos((current) => current.filter((_, photoIndex) => photoIndex !== index));
    setCoverIndex((current) => {
      if (photos.length <= 1 || index === current) return 0;
      if (index < current) return current - 1;
      return current;
    });
  }

  function movePhoto(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= photos.length) return;

    setPhotos((current) => {
      const next = [...current];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
    setCoverIndex((current) => {
      if (current === index) return targetIndex;
      if (current === targetIndex) return index;
      return current;
    });
    setNotice(`${index + 1}. fotoğrafın sırası güncellendi.`);
  }

  async function savePreviewProperty(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saveInProgressRef.current) {
      setNotice("Portföy kayıt işlemi devam ediyor. Lütfen tamamlanmasını bekleyin.");
      return;
    }
    if (photoSelectionInProgressRef.current) {
      setNotice("Fotoğraflar hâlâ hazırlanıyor. Tamamlandığında portföyü kaydedebilirsiniz.");
      return;
    }
    const totalPhotoBytes = photos.reduce((total, photo) => total + estimateStoredPhotoBytes(photo), 0);
    if (photos.length > MAX_PHOTO_COUNT || photos.some((photo) => estimateStoredPhotoBytes(photo) > MAX_PHOTO_FILE_SIZE)
      || totalPhotoBytes > MAX_TOTAL_PHOTO_SIZE) {
      setNotice("Fotoğraf sınırları aşıldı. En fazla 8 fotoğraf, her biri 8 MB ve toplam 32 MB olacak şekilde düzenleyin.");
      return;
    }
    if (!draft.title.trim()) {
      setNotice("Portföy başlığı boş bırakılamaz.");
      return;
    }
    if (!draft.location.trim()) {
      setNotice("İlçe bilgisi boş bırakılamaz.");
      return;
    }
    const hasLatitude = draft.latitude.trim().length > 0;
    const hasLongitude = draft.longitude.trim().length > 0;
    if (hasLatitude !== hasLongitude) {
      setNotice("Harita konumu için enlem ve boylam birlikte girilmelidir.");
      return;
    }
    if (hasLatitude && hasLongitude) {
      const latitudeValue = Number(draft.latitude);
      const longitudeValue = Number(draft.longitude);
      if (!Number.isFinite(latitudeValue) || !Number.isFinite(longitudeValue) || latitudeValue < -90 || latitudeValue > 90 || longitudeValue < -180 || longitudeValue > 180) {
        setNotice("Geçerli bir enlem ve boylam girin veya haritadan konum seçin.");
        return;
      }
    }
    const existingProperty = editingId === null
      ? undefined
      : properties.find((property) => property.id === editingId);
    const generatedId = editingId === null ? createPreviewPropertyId(properties.map((property) => property.id)) : editingId;
    if (generatedId === null) {
      setNotice("Bu tarayıcı güvenli portföy kimliği üretemiyor. Tarayıcıyı güncelleyip yeniden deneyin.");
      return;
    }
    const propertyId = generatedId;
    const identity = createPortfolioIdentity(draft.title.trim(), propertyId);
    const savedAt = new Date().toISOString();
    const nextStatus: PropertyStatus = "Taslak";
    const nextProperty: PreviewProperty = {
      id: propertyId,
      slug: existingProperty?.slug ?? identity.slug,
      listingCode: existingProperty?.listingCode ?? identity.listingCode,
      ...(existingProperty?.createdAt
        ? { createdAt: existingProperty.createdAt }
        : editingId === null ? { createdAt: savedAt } : {}),
      updatedAt: savedAt,
      editorialReviewStatus: "Bekliyor",
      editorialReviewAt: undefined,
      editorialReviewNote: undefined,
      title: draft.title.trim(),
      type: draft.type,
      operation: draft.operation,
      district: draft.location.trim(),
      neighborhood: draft.neighborhood.trim(),
      location: [draft.neighborhood.trim(), draft.location.trim()].filter(Boolean).join(", "),
      latitude: draft.latitude.trim() ? Number(draft.latitude) : undefined,
      longitude: draft.longitude.trim() ? Number(draft.longitude) : undefined,
      price: draft.price.trim() || "Belirtilmedi",
      area: draft.area.trim() || "—",
      status: nextStatus,
      description: draft.description.trim(),
      details: { ...draft.details },
      photos: [...photos],
      coverIndex: Math.min(coverIndex, Math.max(photos.length - 1, 0)),
    };
    const propertyToSave: PreviewProperty = nextProperty;

    saveInProgressRef.current = true;
    try {
      await savePreviewPropertyToStorage(propertyToSave);
    } catch (error) {
      console.error("YESA Realty portfolio save error:", error);
      setNotice("Portföy bu tarayıcıya kaydedilemedi. Depolama alanını kontrol edin ve yeniden deneyin.");
      saveInProgressRef.current = false;
      return;
    }

    if (editingId !== null) {
      setProperties((current) => current.map((property) => property.id === editingId ? propertyToSave : property));
      setReviewNoteDrafts((current) => { const next = { ...current }; delete next[editingId]; return next; });
    } else {
      setProperties((current) => [propertyToSave, ...current]);
    }

    const message = editingId !== null
      ? "Portföy güncellendi ve editoryal kontrolün yeniden yapılması için taslak durumuna alındı. Kayıt bu tarayıcıda saklanır; henüz herkese açık değildir."
      : "Portföy taslak olarak kaydedildi. Kayıt bu tarayıcıda saklanır; henüz yayımlanmadı.";
    resetDraft();
    setSection("properties");
    setNotice(message);
    saveInProgressRef.current = false;
  }

  async function openPropertyPreview(property: PreviewProperty) {
    // Open the tab synchronously from the click so the browser does not block it.
    const previewWindow = window.open("about:blank", "_blank");
    if (!previewWindow) {
      setNotice("Önizleme sekmesi tarayıcı tarafından engellendi. Açılır pencerelere izin verip yeniden deneyin.");
      return;
    }

    try {
      // Store full-size images in IndexedDB; sessionStorage is too small for image data.
      await savePreviewPropertyToStorage(property);
      if (previewWindow.closed) {
        setNotice("Portföy önizleme verileri tarayıcıya kaydedildi; önizleme sekmesi kapatılmış.");
        return;
      }
      previewWindow.location.href = window.location.origin + "/portfoy/oncesleme/" + encodeURIComponent(String(property.id));
      setNotice("Portföy önizlemesi açıldı. Fotoğraflar tarayıcıdaki yerel önizleme alanından yükleniyor.");
    } catch (error) {
      previewWindow.close();
      const message = error instanceof Error ? error.message : "Unknown storage error";
      console.error("YESA Realty preview storage error:", message);
      setNotice("Fotoğraflı önizleme tarayıcı depolamasına kaydedilemedi. Fotoğraflar silinmedi; daha küçük görsellerle yeniden deneyin veya tarayıcı depolama alanını kontrol edin.");
    }
  }

  async function changePreviewStatus(id: number) {
    const currentProperty = properties.find((property) => property.id === id);
    if (!currentProperty || currentProperty.status === "Tasarım örneği") return;
    const nextStatus: PropertyStatus = currentProperty.status === "Taslak" ? "Yayına hazır (önizleme)" : "Taslak";

    if (nextStatus === "Yayına hazır (önizleme)") {
      const missingFields = getPortfolioReadinessIssues(currentProperty);
      if (missingFields.length > 0) {
        setNotice(
          `“${currentProperty.title}” henüz hazır değil. Önce şu alanları tamamlayın: ${missingFields.join(", ")}. Düzenle bölümünden eksikleri ekleyebilirsiniz.`,
        );
        return;
      }
      if (currentProperty.editorialReviewStatus !== "İçerik kontrol edildi") {
        setNotice("Önce Kalite kontrolü bölümünde editoryal incelemeyi tamamlayın. İçerik kontrolü olmadan hazır önizleme durumuna geçilemez.");
        return;
      }
    }

    const updatedProperty: PreviewProperty = { ...currentProperty, status: nextStatus };

    try {
      await savePreviewPropertyToStorage(updatedProperty);
    } catch (error) {
      console.error("YESA Realty portfolio status save error:", error);
      setNotice("Portföy durumu kaydedilemedi. Tarayıcı depolama alanını kontrol edin.");
      return;
    }

    setProperties((current) => current.map((property) => property.id === id ? updatedProperty : property));
    setNotice(nextStatus === "Taslak"
      ? "Portföy taslağa alındı ve bu tarayıcıya kaydedildi."
      : "Portföy yayına hazır olarak işaretlendi ve bu tarayıcıya kaydedildi; siteye yayımlanmadı. Gerçek yayın için ortak veritabanı ve yönetici girişi gerekir.");
  }

  async function updateEditorialReview(
    id: number,
    decision: Exclude<EditorialReviewStatus, "Bekliyor">,
  ) {
    const currentProperty = properties.find((property) => property.id === id);
    if (!currentProperty || currentProperty.status === "Tasarım örneği") return;

    const note = (reviewNoteDrafts[id] ?? currentProperty.editorialReviewNote ?? "").trim();
    if (decision === "İçerik kontrol edildi") {
      const issues = getPortfolioReadinessIssues(currentProperty);
      if (issues.length > 0) {
        setNotice("İçerik kontrolü tamamlanamaz. Önce eksik alanları tamamlayın: " + issues.join(", ") + ".");
        return;
      }
    }
    if (decision === "Düzeltme gerekli" && note.length < 8) {
      setNotice("Düzeltme talebinde en az 8 karakterlik açıklama yazın.");
      return;
    }

    const updatedProperty: PreviewProperty = {
      ...currentProperty,
      editorialReviewStatus: decision,
      editorialReviewAt: new Date().toISOString(),
      editorialReviewNote: note || undefined,
    };

    try {
      await savePreviewPropertyToStorage(updatedProperty);
    } catch (error) {
      console.error("YESA Realty editorial review save error:", error);
      setNotice("Editoryal kontrol kaydedilemedi. Tarayıcı depolama alanını kontrol edin.");
      return;
    }

    setProperties((current) => current.map((property) => property.id === id ? updatedProperty : property));
    setReviewNoteDrafts((current) => ({ ...current, [id]: note }));
    setNotice(decision + " olarak işaretlendi ve bu tarayıcıya kaydedildi. Bu işlem resmî evrak doğrulaması veya siteye yayın onayı değildir.");
  }

  async function removePreviewProperty(id: number) {
    const property = properties.find((item) => item.id === id);
    if (!property || property.status === "Tasarım örneği") {
      setNotice("Tasarım örneği kayıtları bu ekrandan kaldırılamaz.");
      return;
    }

    const confirmed = window.confirm(
      `“${property.title}” portföyü bu tarayıcının yerel kayıtlarından kaldırılacak. Devam etmek istiyor musunuz?`,
    );
    if (!confirmed) return;

    try {
      await deletePreviewPropertyFromStorage(id);
    } catch (error) {
      console.error("YESA Realty portfolio delete error:", error);
      setNotice("Portföy tarayıcı kaydından kaldırılamadı. Lütfen yeniden deneyin.");
      return;
    }

    setProperties((current) => current.filter((item) => item.id !== id));
    setReviewNoteDrafts((current) => { const next = { ...current }; delete next[id]; return next; });
    if (editingId === id) resetDraft();
    setNotice("Portföy bu tarayıcının kayıtlarından kaldırıldı.");
  }

  const localPreviewProperties = properties.filter((property) => property.status !== "Tasarım örneği");
  const localPreviewPhotoCount = localPreviewProperties.reduce((total, property) => total + (property.photos?.length ?? 0), 0);
  const localPreviewPhotoBytes = localPreviewProperties.reduce(
    (total, property) => total + (property.photos ?? []).reduce((photoTotal, photo) => photoTotal + estimateStoredPhotoBytes(photo), 0),
    0,
  );
  const draftCount = properties.filter((property) => property.status === "Taslak").length;
  const readyCount = properties.filter((property) => property.status === "Yayına hazır (önizleme)").length;
  const portfolioQuality = properties
    .filter((property) => property.status !== "Tasarım örneği")
    .map((property) => ({
      property,
      issues: getPortfolioReadinessIssues(property),
      recommendations: getPortfolioQualityRecommendations(property),
    }))
    .sort((left, right) =>
      right.issues.length - left.issues.length
      || right.recommendations.length - left.recommendations.length,
    );
  const incompletePortfolioCount = portfolioQuality.filter((item) => item.issues.length > 0).length;
  const completePortfolioCount = portfolioQuality.length - incompletePortfolioCount;
  const recommendationPortfolioCount = portfolioQuality.filter(({ property, recommendations }) => {
    const diagnostics = photoResolutionDiagnostics[property.id];
    return recommendations.length > 0
      || (diagnostics?.lowResolutionIndexes.length ?? 0) > 0
      || (diagnostics?.unreadableIndexes.length ?? 0) > 0;
  }).length;
  const editorialPendingCount = portfolioQuality.filter(
    ({ property }) => (property.editorialReviewStatus ?? "Bekliyor") === "Bekliyor",
  ).length;
  const editorialReviewedCount = portfolioQuality.filter(
    ({ property }) => property.editorialReviewStatus === "İçerik kontrol edildi",
  ).length;
  const editorialChangesCount = portfolioQuality.filter(
    ({ property }) => property.editorialReviewStatus === "Düzeltme gerekli",
  ).length;
  const filteredPortfolioQuality = portfolioQuality.filter(({ property, issues, recommendations }) => {
    if (qualityFilter === "Eksik bilgiler") return issues.length > 0;
    if (qualityFilter === "Bilgiler tamam") return issues.length === 0;
    if (qualityFilter === "İyileştirme önerisi") {
      const diagnostics = photoResolutionDiagnostics[property.id];
      return recommendations.length > 0
        || (diagnostics?.lowResolutionIndexes.length ?? 0) > 0
        || (diagnostics?.unreadableIndexes.length ?? 0) > 0;
    }
    if (qualityFilter === "Kontrol bekliyor") return (property.editorialReviewStatus ?? "Bekliyor") === "Bekliyor";
    if (qualityFilter === "İçerik kontrol edildi") return property.editorialReviewStatus === "İçerik kontrol edildi";
    if (qualityFilter === "Düzeltme gerekli") return property.editorialReviewStatus === "Düzeltme gerekli";
    return true;
  });
  const readyWithIssuesCount = portfolioQuality.filter(
    (item) => item.property.status === "Yayına hazır (önizleme)" && item.issues.length > 0,
  ).length;
  const draftLatitude = Number(draft.latitude);
  const draftLongitude = Number(draft.longitude);
  const draftMapPoint: [number, number] | null = draft.latitude.trim() && draft.longitude.trim()
    && Number.isFinite(draftLatitude) && Number.isFinite(draftLongitude)
    && draftLatitude >= -90 && draftLatitude <= 90 && draftLongitude >= -180 && draftLongitude <= 180
    ? [draftLatitude, draftLongitude]
    : null;

  return (
    <main className="yd-admin">
      <aside className="yd-sidebar">
        <Link href="/" className="yd-brand" aria-label="YESA Realty ana sayfa">
          <span className="yd-brand-name">YESA</span>
          <span className="yd-brand-sub">REALTY</span>
        </Link>
        <div className="yd-side-caption">YÖNETİM ALANI</div>
        <nav className="yd-nav" aria-label="Yönetim menüsü">
          {navigation.map((item) => (
            <button key={item.id} type="button" className={`yd-nav-item ${section === item.id ? "is-active" : ""}`} onClick={() => item.id === "create" ? openCreate() : changeSection(item.id)}>
              <span className="yd-nav-symbol">{item.symbol}</span>
              <span>{item.label}</span>
              {item.id === "create" && <span className="yd-nav-plus">+</span>}
            </button>
          ))}
        </nav>
        <div className="yd-sidebar-bottom">
          <div className="yd-profile-mark">YR</div>
          <div><strong>YESA Realty</strong><span>Yönetici önizlemesi</span></div>
        </div>
      </aside>

      <div className="yd-main">
        <header className="yd-topbar">
          <div>
            <p className="yd-breadcrumb">YESA REALTY <span>/</span> YÖNETİM</p>
            <h1>{editingId !== null && section === "create" ? "Portföyü düzenle" : navigation.find((item) => item.id === section)?.label}</h1>
          </div>
          <Link href="/" className="yd-site-link">Siteyi görüntüle <span>↗</span></Link>
        </header>

        <div className="yd-preview-warning">
          <span className="yd-warning-icon">!</span>
          <p><strong>Önizleme modu</strong> — Kayıtlar yalnızca bu tarayıcıda tutulur; ortak veritabanına aktarılmaz ve herkese açık yayımlanmaz. Yerel geliştirme ortamında giriş kapısı yoktur. Canlı ortamda <code>YESA_ADMIN_USER</code> ve <code>YESA_ADMIN_PASSWORD</code> tanımlandığında geçici HTTP Basic Auth devreye girer; kalıcı kullanıcı/rol sistemi henüz kurulmamıştır. Gerçek müşteri bilgisi girmeyin.</p>
        </div>

        {notice && <div className="yd-notice" role="status">{notice}</div>}

        {section === "overview" && (
          <section className="yd-content">
            <div className="yd-welcome-row">
              <div><p className="yd-eyebrow">YÖNETİM MERKEZİ</p><h2>Gayrimenkul portföyünüz<br /><em>tek bir yerde.</em></h2><p className="yd-lead">YESA Realty web sitesinin içerik ve portföy yönetim alanı.</p></div>
              <button type="button" className="yd-primary-button" onClick={openCreate}>Yeni portföy oluştur <span>＋</span></button>
            </div>

            <div className="yd-stat-grid">
              <article className="yd-stat-card"><span>PORTFÖY KAYITLARI</span><strong>{properties.length.toString().padStart(2, "0")}</strong><small>Tasarım örnekleri ve bu tarayıcıdaki kayıtlar</small></article>
              <article className="yd-stat-card"><span>TASLAKLAR</span><strong>{draftCount.toString().padStart(2, "0")}</strong><small>Henüz yayımlanmayan yerel taslak kayıtları</small></article>
              <article className="yd-stat-card"><span>YAYINA HAZIR · ÖNİZLEME</span><strong>{readyCount.toString().padStart(2, "0")}</strong><small>Editoryal kontrol sonrası işaretlenir; sitede yayımlanmaz</small></article>
            </div>

            <div className="yd-section-heading"><div><p className="yd-eyebrow">SON KAYITLAR</p><h3>Portföy vitrini</h3></div><button type="button" className="yd-text-button" onClick={() => changeSection("properties")}>Tüm portföyler <span>→</span></button></div>
            <div className="yd-recent-list">
              {properties.slice(0, 3).map((property) => <div className="yd-recent-row" key={property.id}>{property.photos?.[property.coverIndex ?? 0] ? <img className="yd-property-thumb" src={property.photos[property.coverIndex ?? 0]} alt="Portföy önizleme" /> : <span className="yd-row-type">{property.type}</span>}<div className="yd-row-main"><strong>{property.title}</strong><small>{property.operation} · {property.location}</small></div><span className={`yd-status ${property.status === "Taslak" ? "yd-status-draft" : property.status === "Yayına hazır (önizleme)" ? "yd-status-ready" : ""}`}>{property.status}</span></div>)}
              {properties.length === 0 && <p className="yd-empty">Henüz önizleme kaydı yok. Yeni portföy oluşturarak başlayabilirsiniz.</p>}
            </div>

            <div className="yd-quick-grid">
              <button type="button" className="yd-quick-card" onClick={openCreate}><span>＋</span><strong>Yeni portföy ekle</strong><small>İlan bilgilerini taslak olarak girin</small></button>
              <button type="button" className="yd-quick-card" onClick={() => changeSection("requests")}><span>↗</span><strong>Başvuruları görüntüle</strong><small>Form bağlantısı henüz etkin değil</small></button>
              <Link href="/bolgeler" className="yd-quick-card"><span>⌖</span><strong>Bölge rehberini aç</strong><small>İlçe ve mahalle sayfalarını inceleyin</small></Link>
            </div>
          </section>
        )}

        {section === "properties" && (
          <section className="yd-content">
            <div className="yd-section-heading yd-list-heading"><div><p className="yd-eyebrow">PORTFÖY YÖNETİMİ</p><h2>Portföyler</h2><p className="yd-muted">Yerel kayıtları düzenleyebilir ve editoryal kontrol tamamlandıktan sonra hazır önizleme durumuna alabilirsiniz. Hiçbiri gerçek sitede yayımlanmaz.</p></div><button type="button" className="yd-primary-button" onClick={openCreate}>Yeni portföy <span>＋</span></button></div>
            <div className="yd-toolbar">
              <label className="yd-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Portföy veya konum ara" /></label>
              <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Gayrimenkul türüne göre filtrele"><option>Tümü</option><option>Konut</option><option>Müstakil</option><option>Arsa</option><option>Ticari</option></select>
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Portföy durumuna göre filtrele"><option>Tüm durumlar</option><option>Tasarım örneği</option><option>Taslak</option><option>Yayına hazır (önizleme)</option></select>
              <button type="button" className="yd-export-button" onClick={exportPreviewProperties}>CSV dışa aktar ↓</button>
              <button type="button" className="yd-export-button" onClick={exportPortfolioBackup}>JSON yedek indir ↓</button>
              <button type="button" className="yd-export-button" onClick={() => backupFileInputRef.current?.click()}>Yedekten geri yükle ↑</button>
              <input ref={backupFileInputRef} className="yd-backup-file-input" type="file" accept=".json,application/json" onChange={handlePortfolioBackupImport} aria-label="YESA Realty JSON portföy yedeği seç" />
            </div>
            <p className="yd-backup-note">JSON yedeği fotoğrafları da içerir. Geri yükleme, bu tarayıcıdaki mevcut yerel portföy kayıtlarının yerini alır; işlem öncesinde onay istenir.</p>
            <div className="yd-table-wrap"><table className="yd-table"><thead><tr><th>PORTFÖY</th><th>TÜR</th><th>KONUM</th><th>FİYAT</th><th>DURUM</th><th>İŞLEM</th></tr></thead><tbody>
              {visibleProperties.map((property) => <tr key={property.id}>
                <td><div className="yd-table-property">{property.photos?.[property.coverIndex ?? 0] && <img src={property.photos[property.coverIndex ?? 0]} alt="" />}<div><strong>{property.title}</strong><small>{property.operation} · {property.area}</small>
                    {property.status !== "Tasarım örneği" && <small>YESA KODU · {property.listingCode ?? createPortfolioIdentity(property.title, property.id).listingCode}</small>}
                    {property.status !== "Tasarım örneği" && <small>SON GÜNCELLEME · {formatPortfolioTimestamp(property.updatedAt)}</small>}</div></div></td>
                <td>{property.type}</td><td><div className="yd-property-location-cell">{property.location}{typeof property.latitude === "number" && typeof property.longitude === "number" && <small>Harita konumu seçildi</small>}</div></td><td>{property.price}</td>
                <td><span className={`yd-status ${property.status === "Taslak" ? "yd-status-draft" : property.status === "Yayına hazır (önizleme)" ? "yd-status-ready" : ""}`}>{property.status}</span></td>
                <td><div className="yd-row-actions">
                  {property.status === "Tasarım örneği" ? <Link href={property.type === "Konut" ? "/portfoy/ornek-konut" : property.type === "Müstakil" ? "/portfoy/ornek-villa" : property.type === "Ticari" ? "/portfoy/ornek-ticari" : "/portfoy/ornek-arsa"} target="_blank">Önizle</Link> : <>
                    <button type="button" className="yd-manage-button" onClick={() => openPropertyPreview(property)}>Önizle</button>
                    <button type="button" className="yd-manage-button" onClick={() => startEdit(property)}>Düzenle</button>
                    <button
                      type="button"
                      className="yd-manage-button yd-status-toggle"
                      onClick={() => changePreviewStatus(property.id)}
                      disabled={property.status === "Taslak" && property.editorialReviewStatus !== "İçerik kontrol edildi"}
                      title={property.status === "Taslak" && property.editorialReviewStatus !== "İçerik kontrol edildi" ? "Önce kalite merkezinde editoryal kontrolü tamamlayın." : undefined}
                    >{property.status === "Taslak"
                        ? property.editorialReviewStatus === "İçerik kontrol edildi"
                          ? "Hazır işaretle"
                          : property.editorialReviewStatus === "Düzeltme gerekli"
                            ? "Düzeltme bekleniyor"
                            : "Önce kontrol et"
                        : "Taslağa al"}</button>
                    <button type="button" className="yd-manage-button yd-remove-button" onClick={() => removePreviewProperty(property.id)}>Kaldır</button>
                  </>}
                </div></td>
              </tr>)}
              {visibleProperties.length === 0 && <tr><td colSpan={6} className="yd-table-empty">Aramanızla eşleşen kayıt bulunamadı.</td></tr>}
            </tbody></table></div>
          </section>
        )}

        {section === "quality" && (
          <section className="yd-content yd-quality-content">
            <div className="yd-section-heading yd-list-heading">
              <div>
                <p className="yd-eyebrow">PORTFÖY KALİTESİ</p>
                <h2>Bilgi tamamlama merkezi</h2>
                <p className="yd-muted">Bilgi tamlığını ve editoryal inceleme kararlarını ayrı ayrı takip edin. Bu ekran resmî belge doğrulaması veya yayın işlemi yapmaz.</p>
              </div>
              <button type="button" className="yd-secondary-button" onClick={() => changeSection("properties")}>Portföy listesine dön <span>→</span></button>
            </div>

            <div className="yd-stat-grid yd-quality-stats">
              <article className="yd-stat-card"><span>YEREL PORTFÖYLER</span><strong>{portfolioQuality.length.toString().padStart(2, "0")}</strong><small>Tasarım örnekleri hariç kayıtlar</small></article>
              <article className="yd-stat-card"><span>BİLGİLERİ TAMAM</span><strong>{completePortfolioCount.toString().padStart(2, "0")}</strong><small>Temel içerik alanları tamamlananlar</small></article>
              <article className="yd-stat-card"><span>EKSİK BİLGİ VAR</span><strong>{incompletePortfolioCount.toString().padStart(2, "0")}</strong><small>Düzenleme bekleyen yerel kayıtlar</small></article>
            </div>

            <p className="yd-quality-advisory-summary">
              {recommendationPortfolioCount} portföyde sunumu güçlendirecek öneri bulunuyor. Bu öneriler bilgi eksiklerinden ayrıdır; editoryal kontrolü veya hazır önizleme durumunu tek başına engellemez. Fotoğraf çözünürlükleri yalnızca bu tarayıcıda kontrol edilir; dosyalar gönderilmez.
            </p>

            <div className="yd-section-heading yd-editorial-summary-heading">
              <div><p className="yd-eyebrow">EDİTORYAL SÜREÇ</p><h3>İçerik inceleme durumu</h3></div>
            </div>
            <div className="yd-stat-grid yd-quality-stats yd-editorial-stats">
              <article className="yd-stat-card"><span>KONTROL BEKLİYOR</span><strong>{editorialPendingCount.toString().padStart(2, "0")}</strong><small>Henüz editoryal karar verilmedi</small></article>
              <article className="yd-stat-card"><span>İÇERİK KONTROL EDİLDİ</span><strong>{editorialReviewedCount.toString().padStart(2, "0")}</strong><small>İçerik incelemesi işaretlendi</small></article>
              <article className="yd-stat-card"><span>DÜZELTME GEREKLİ</span><strong>{editorialChangesCount.toString().padStart(2, "0")}</strong><small>Not eklenmiş düzeltme talebi</small></article>
            </div>

            {readyWithIssuesCount > 0 && (
              <div className="yd-quality-alert" role="status">
                <strong>Yeniden kontrol edilmesi gereken kayıtlar var</strong>
                <p>{readyWithIssuesCount} portföy daha önce “Yayına hazır (önizleme)” olarak işaretlenmiş, ancak mevcut kontrol listesinde eksik bilgi içeriyor. Bu önizleme durumu gerçek yayın anlamına gelmez.</p>
              </div>
            )}

            {portfolioQuality.length > 0 && (
              <div className="yd-quality-filters" role="group" aria-label="Portföy kalite durumuna göre filtrele">
                {([
                  { label: "Tümü", count: portfolioQuality.length },
                  { label: "Eksik bilgiler", count: incompletePortfolioCount },
                  { label: "Bilgiler tamam", count: completePortfolioCount },
                  { label: "İyileştirme önerisi", count: recommendationPortfolioCount },
                  { label: "Kontrol bekliyor", count: editorialPendingCount },
                  { label: "İçerik kontrol edildi", count: editorialReviewedCount },
                  { label: "Düzeltme gerekli", count: editorialChangesCount },
                ] as const).map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    className={qualityFilter === item.label ? "is-active" : ""}
                    aria-pressed={qualityFilter === item.label}
                    onClick={() => setQualityFilter(item.label)}
                  >
                    {item.label}<span>{item.count}</span>
                  </button>
                ))}
              </div>
            )}

            {portfolioQuality.length === 0 ? (
              <div className="yd-empty-panel yd-quality-empty">
                <span>＋</span>
                <h3>Henüz yerel portföy kaydı yok</h3>
                <p>İlk portföyünüzü oluşturduğunuzda eksik bilgi ve tamamlanma durumu burada görünecek.</p>
                <button type="button" className="yd-primary-button" onClick={openCreate}>İlk portföyü oluştur <span>→</span></button>
              </div>
            ) : (
              <div className="yd-quality-list">
                {filteredPortfolioQuality.map(({ property, issues, recommendations }) => {
                  const diagnostics = photoResolutionDiagnostics[property.id];
                  return (

                  <article className={"yd-quality-card " + (issues.length > 0 ? "has-issues" : "is-complete")} key={property.id}>
                    <div className="yd-quality-card-main">
                      <div className="yd-quality-card-top">
                        <span className="yd-quality-type">{property.type} · {property.operation}</span>
                        <span className={"yd-quality-state " + (issues.length > 0 ? "is-incomplete" : "is-complete")}>
                          {issues.length > 0 ? "Bilgi eksik" : "Bilgiler tamam"}
                        </span>
                      </div>
                      <h3>{property.title}</h3>
                      <p className="yd-quality-location">{[property.neighborhood, property.district ?? property.location].filter(Boolean).join(" · ")}</p>
                      <div className="yd-quality-checks">
                        <strong>{issues.length > 0 ? "Tamamlanması gerekenler" : "İçerik kontrolü"}</strong>
                        {issues.length > 0 ? (
                          <ul>
                            {issues.map((issue) => <li key={property.id + "-" + issue}>{issue}</li>)}
                          </ul>
                        ) : (
                          <p>Mevcut temel bilgi, açıklama ve fotoğraf kontrol listesi tamamlandı.</p>
                        )}
                      </div>
                      <div className="yd-quality-recommendations">
                        <strong>Sunumu güçlendirmek için öneriler</strong>
                        {recommendations.length > 0 ? (
                          <ul>
                            {recommendations.map((recommendation) => <li key={property.id + "-" + recommendation}>{recommendation}</li>)}
                          </ul>
                        ) : (
                          <p>Bu kayıt için ek içerik önerisi bulunmuyor.</p>
                        )}
                        {diagnostics?.status === "checking" && (
                          <p role="status">Fotoğrafların çözünürlüğü kontrol ediliyor…</p>
                        )}
                        {diagnostics?.status === "complete" && diagnostics.lowResolutionIndexes.length > 0 && (
                          <ul>
                            {diagnostics.lowResolutionIndexes.map((index) => (
                              <li key={property.id + "-low-" + index}>
                                {index + 1}. fotoğraf 1200 × 800 px önerilen çözünürlük eşiğinin altında.
                              </li>
                            ))}
                          </ul>
                        )}
                        {diagnostics?.status === "complete" && diagnostics.unreadableIndexes.length > 0 && (
                          <ul>
                            {diagnostics.unreadableIndexes.map((index) => (
                              <li key={property.id + "-unreadable-" + index}>
                                {index + 1}. fotoğrafın çözünürlüğü okunamadı; dosyayı yeniden kontrol edin.
                              </li>
                            ))}
                          </ul>
                        )}
                        {diagnostics?.status === "complete"
                          && diagnostics.lowResolutionIndexes.length === 0
                          && diagnostics.unreadableIndexes.length === 0
                          && (property.photos?.length ?? 0) > 0 && (
                            <p>Fotoğraflar önerilen çözünürlük eşiğinde.</p>
                          )}
                      </div>
                      <div className="yd-editorial-review">
                        <div className="yd-editorial-review-heading">
                          <strong>Editoryal kontrol</strong>
                          <span className={"yd-editorial-review-status " + ((property.editorialReviewStatus ?? "Bekliyor") === "İçerik kontrol edildi" ? "is-reviewed" : (property.editorialReviewStatus ?? "Bekliyor") === "Düzeltme gerekli" ? "needs-changes" : "is-pending")}>
                            {property.editorialReviewStatus ?? "Bekliyor"}
                          </span>
                        </div>
                        {property.editorialReviewAt && (
                          <small className="yd-editorial-review-date">Son karar: {formatPortfolioTimestamp(property.editorialReviewAt)}</small>
                        )}
                        <label className="yd-editorial-review-note">
                          <span>Kontrol notu / düzeltme açıklaması</span>
                          <textarea
                            rows={3}
                            maxLength={600}
                            value={reviewNoteDrafts[property.id] ?? property.editorialReviewNote ?? ""}
                            onChange={(event) => setReviewNoteDrafts((current) => ({ ...current, [property.id]: event.target.value }))}
                            placeholder="Gerekli gördüğünüz içerik düzeltmelerini buraya yazın."
                          />
                        </label>
                        <div className="yd-editorial-review-actions">
                          <button type="button" disabled={issues.length > 0} onClick={() => updateEditorialReview(property.id, "İçerik kontrol edildi")}>İçerik kontrol edildi</button>
                          <button type="button" disabled={(reviewNoteDrafts[property.id] ?? property.editorialReviewNote ?? "").trim().length < 8} onClick={() => updateEditorialReview(property.id, "Düzeltme gerekli")}>Düzeltme gerekli</button>
                        </div>
                        {issues.length > 0 && <small className="yd-editorial-review-hint">İçerik kontrolü işaretlenmeden önce eksik bilgi alanlarını tamamlayın.</small>}
                      </div>
                    </div>
                    <div className="yd-quality-card-actions">
                      <span className="yd-quality-current-status">{property.status}</span>
                      <button type="button" className="yd-manage-button" onClick={() => startEdit(property)}>Portföyü düzenle <span>→</span></button>
                    </div>
                  </article>
                  );
                })}
              </div>
            )}
            {portfolioQuality.length > 0 && filteredPortfolioQuality.length === 0 && (
              <div className="yd-empty-panel yd-quality-filter-empty">
                <h3>Bu filtrede portföy yok</h3>
                <p>Seçili kalite durumunda görüntülenecek kayıt bulunmuyor.</p>
                <button type="button" className="yd-secondary-button" onClick={() => setQualityFilter("Tümü")}>Tüm portföyleri göster</button>
              </div>
            )}

            <p className="yd-quality-footnote">“İçerik kontrol edildi” işareti yalnızca editoryal incelemeyi belirtir; tapu, imar, yetki belgesi, fiyat veya diğer bilgilerin resmî doğrulaması değildir ve ilanı yayımlamaz. Kayıtlar bu tarayıcıda kalır.</p>
          </section>
        )}

        {section === "create" && (
          <section className="yd-content yd-create-content">
            <div className="yd-section-heading"><div><p className="yd-eyebrow">{editingId !== null ? "KAYDI DÜZENLE" : "YENİ KAYIT"}</p><h2>{editingId !== null ? "Portföyü düzenle" : "Portföy bilgileri"}</h2><p className="yd-muted">Gayrimenkul türünü seçin; ilgili özellik alanları otomatik olarak değişsin. Kaydettiğiniz bilgiler bu tarayıcıda saklanır; ortak yayına açılmaz.</p></div></div>
            <form className="yd-form yd-portfolio-form" onSubmit={savePreviewProperty}>
              <div className="yd-form-section-title"><span>01</span><div><strong>Temel bilgiler</strong><small>İlanın başlığı, türü ve konumu</small></div></div>
              <label className="yd-field yd-field-wide"><span>Portföy başlığı *</span><input required maxLength={90} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} placeholder="Örn. Deniz manzaralı geniş daire" /></label>
              <div className="yd-form-grid">
                <label className="yd-field"><span>İlan türü *</span><select value={draft.operation} onChange={(event) => setDraft({ ...draft, operation: event.target.value as Operation })}><option>Satılık</option><option>Kiralık</option></select></label>
                <label className="yd-field"><span>Gayrimenkul türü *</span><select value={draft.type} onChange={(event) => setDraft({ ...draft, type: event.target.value as PropertyType, details: {} })}><option>Konut</option><option>Müstakil</option><option>Arsa</option><option>Ticari</option></select></label>
                <label className="yd-field"><span>İlçe *</span><input required maxLength={120} value={draft.location} onChange={(event) => setDraft({ ...draft, location: event.target.value })} placeholder="Örn. Ortahisar" /></label>
                <label className="yd-field"><span>Mahalle</span><input maxLength={120} value={draft.neighborhood} onChange={(event) => setDraft({ ...draft, neighborhood: event.target.value })} placeholder="Örn. Çukurçayır" /></label>
                <label className="yd-field"><span>Fiyat</span><input maxLength={80} value={draft.price} onChange={(event) => setDraft({ ...draft, price: event.target.value })} placeholder="Örn. 5.500.000 TL" /></label>
                <label className="yd-field"><span>Öne çıkan alan bilgisi</span><input maxLength={80} value={draft.area} onChange={(event) => setDraft({ ...draft, area: event.target.value })} placeholder={draft.type === "Arsa" ? "Örn. 620 m²" : "Örn. 145 m²"} /></label>
              </div>

              <div className="yd-form-section-title yd-form-section-spaced"><span>02</span><div><strong>Harita konumu</strong><small>Haritaya tıklayarak mülkün koordinatlarını seçin</small></div></div>
              <div className="yd-location-picker">
                <div className="yd-location-picker-map">
                  <PropertyLocationMap
                    center={draftMapPoint ?? DEFAULT_MAP_CENTER}
                    selected={draftMapPoint}
                    places={[]}
                    onSelect={(latitude, longitude) => setDraft((current) => ({ ...current, latitude: latitude.toFixed(6), longitude: longitude.toFixed(6) }))}
                  />
                </div>
                <div className="yd-location-picker-controls">
                  <p className="yd-location-picker-title">Mülkün harita konumu</p>
                  <p className="yd-location-picker-help">Haritada mülkün bulunduğu noktaya tıklayın. Enlem ve boylam otomatik doldurulur. Başlangıç haritası Trabzon merkezidir; burada otomatik bir mülk konumu seçili değildir.</p>
                  <div className="yd-location-coordinate-grid">
                    <label><span>ENLEM</span><input inputMode="decimal" value={draft.latitude} onChange={(event) => setDraft((current) => ({ ...current, latitude: event.target.value }))} placeholder="41.005500" /></label>
                    <label><span>BOYLAM</span><input inputMode="decimal" value={draft.longitude} onChange={(event) => setDraft((current) => ({ ...current, longitude: event.target.value }))} placeholder="39.730100" /></label>
                  </div>
                  <p className={`yd-location-state ${draftMapPoint ? "is-selected" : ""}`}>{draftMapPoint ? `Seçili konum: ${draftMapPoint[0].toFixed(6)}, ${draftMapPoint[1].toFixed(6)}` : "Henüz mülk konumu seçilmedi."}</p>
                  <button type="button" className="yd-location-clear" disabled={!draftMapPoint && !draft.latitude && !draft.longitude} onClick={() => setDraft((current) => ({ ...current, latitude: "", longitude: "" }))}>Konumu temizle</button>
                  <Link href="/harita" target="_blank" className="yd-location-analysis-link">Yakın çevre analizini aç ↗</Link>
                </div>
              </div>

              <div className="yd-form-section-title yd-form-section-spaced"><span>03</span><div><strong>{draft.type} özellikleri</strong><small>Yalnızca seçilen gayrimenkul türüyle ilgili bilgiler</small></div></div>
              <div className="yd-form-grid yd-type-fields">
                {detailFields[draft.type].map((field) => <label className="yd-field" key={field.key}><span>{field.label}</span><input maxLength={500} value={draft.details[field.key] ?? ""} onChange={(event) => updateDetail(field.key, event.target.value)} placeholder={field.placeholder} /></label>)}
              </div>

              <label className="yd-field yd-field-wide yd-description-field"><span>Portföy açıklaması</span><textarea rows={5} maxLength={1500} value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} placeholder="Gayrimenkulün konumu, kullanım özellikleri ve öne çıkan yönlerini açıklayın." /></label>

              <div className="yd-form-section-title yd-form-section-spaced"><span>04</span><div><strong>Fotoğraf galerisi</strong><small>En fazla 8 fotoğraf seçin ve kapak görselini belirleyin</small></div></div>
              <div className="yd-photo-upload">
                <label className="yd-photo-picker"><input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={handlePhotoSelect} /><span className="yd-photo-picker-icon">＋</span><strong>Fotoğraf seçin</strong><small>JPG, PNG veya WebP · En fazla 8 görsel · Her biri 8 MB · Toplam 32 MB</small></label>
                <p className="yd-photo-local-note">Fotoğraflar bu tarayıcının yerel önizleme alanında tutulur; sunucuya yüklenmez.</p>
              </div>
              {photos.length > 0 && <div className="yd-photo-grid">{photos.map((photo, index) => <article className={`yd-photo-item ${coverIndex === index ? "is-cover" : ""}`} key={`${index}-${photo.slice(0, 24)}`}><img src={photo} alt={`Seçilen portföy fotoğrafı ${index + 1}`} /><div className="yd-photo-actions"><div className="yd-photo-order"><button type="button" className="yd-photo-move" onClick={() => movePhoto(index, -1)} disabled={index === 0} aria-label={`${index + 1}. fotoğrafı sola taşı`} title="Sola taşı">←</button><button type="button" className="yd-photo-move" onClick={() => movePhoto(index, 1)} disabled={index === photos.length - 1} aria-label={`${index + 1}. fotoğrafı sağa taşı`} title="Sağa taşı">→</button><span>{index + 1}/{photos.length}</span></div><div className="yd-photo-choices"><button type="button" className="yd-cover-button" onClick={() => setCoverIndex(index)}>{coverIndex === index ? "Kapak fotoğrafı" : "Kapak yap"}</button><button type="button" className="yd-remove-photo" onClick={() => removePhoto(index)} aria-label={`${index + 1}. fotoğrafı kaldır`}>×</button></div></div></article>)}</div>}

              <div className="yd-form-actions"><button type="button" className="yd-secondary-button" onClick={() => { resetDraft(); changeSection("properties"); }}>Vazgeç</button><button type="submit" className="yd-primary-button">{editingId !== null ? "Değişiklikleri kaydet" : "Taslak olarak kaydet"} <span>→</span></button></div>
            </form>
          </section>
        )}

        {section === "requests" && (
          <section className="yd-content yd-leads-content">
            <div className="yd-section-heading yd-leads-heading">
              <div>
                <p className="yd-eyebrow">MÜŞTERİ İLETİŞİMİ</p>
                <h2>Başvuru merkezi</h2>
                <p className="yd-muted">Mülk arama, mülk satışı ve ücretsiz değerleme taleplerinin takip ekranı.</p>
              </div>
              <span className="yd-lead-demo-note">TEMSİLİ ÖNİZLEME VERİLERİ</span>
            </div>

            <div className="yd-lead-summary-grid">
              <article><span>TOPLAM BAŞVURU</span><strong>{leads.length.toString().padStart(2, "0")}</strong><small>Örnek kayıt</small></article>
              <article><span>YENİ</span><strong>{leads.filter((lead) => lead.status === "Yeni").length.toString().padStart(2, "0")}</strong><small>İlk değerlendirme bekliyor</small></article>
              <article><span>TAKİPTE</span><strong>{leads.filter((lead) => lead.status === "Takipte" || lead.status === "İletişim kuruldu").length.toString().padStart(2, "0")}</strong><small>İletişim sürecindeki kayıtlar</small></article>
              <article><span>TAMAMLANAN</span><strong>{leads.filter((lead) => lead.status === "Tamamlandı").length.toString().padStart(2, "0")}</strong><small>Sonuçlandırılmış kayıt</small></article>
            </div>

            <div className="yd-lead-category-strip">
              <button type="button" className={leadCategoryFilter === "Tümü" ? "is-active" : ""} onClick={() => setLeadCategoryFilter("Tümü")}>Tüm başvurular <span>{leads.length}</span></button>
              <button type="button" className={leadCategoryFilter === "Mülk arıyorum" ? "is-active" : ""} onClick={() => setLeadCategoryFilter("Mülk arıyorum")}>Mülk arıyorum <span>{leads.filter((lead) => lead.category === "Mülk arıyorum").length}</span></button>
              <button type="button" className={leadCategoryFilter === "Mülkümü satmak istiyorum" ? "is-active" : ""} onClick={() => setLeadCategoryFilter("Mülkümü satmak istiyorum")}>Mülk satışı <span>{leads.filter((lead) => lead.category === "Mülkümü satmak istiyorum").length}</span></button>
              <button type="button" className={leadCategoryFilter === "Ücretsiz değerleme" ? "is-active" : ""} onClick={() => setLeadCategoryFilter("Ücretsiz değerleme")}>Ücretsiz değerleme <span>{leads.filter((lead) => lead.category === "Ücretsiz değerleme").length}</span></button>
            </div>

            <div className="yd-lead-toolbar">
              <label className="yd-lead-search"><span>⌕</span><input value={leadSearch} onChange={(event) => setLeadSearch(event.target.value)} placeholder="Başvuru, ilçe veya gayrimenkul ara" /></label>
              <select value={leadStatusFilter} onChange={(event) => setLeadStatusFilter(event.target.value as LeadStatus | "Tümü")} aria-label="Başvuru durumuna göre filtrele">
                <option value="Tümü">Tüm durumlar</option><option>Yeni</option><option>İletişim kuruldu</option><option>Takipte</option><option>Tamamlandı</option>
              </select>
            </div>

            <div className="yd-lead-list">
              {visibleLeads.map((lead) => (
                <article className="yd-lead-card" key={lead.id}>
                  <div className="yd-lead-card-main">
                    <div className="yd-lead-card-heading"><span className="yd-lead-category-label">{lead.category}</span><span className="yd-lead-date">{lead.createdAt}</span></div>
                    <h3>{lead.name}</h3>
                    <div className="yd-lead-meta"><span>{lead.propertyType}</span><span>{lead.district}</span><span>{lead.phone}</span></div>
                  </div>
                  <div className="yd-lead-card-actions">
                    <label><span>TAKİP DURUMU</span><select value={lead.status} onChange={(event) => updateLeadStatus(lead.id, event.target.value as LeadStatus)} aria-label={`${lead.name} başvuru durumu`}><option>Yeni</option><option>İletişim kuruldu</option><option>Takipte</option><option>Tamamlandı</option></select></label>
                    <div><button type="button" className="yd-lead-detail-button" onClick={(event) => openLeadDetails(lead, event.currentTarget)}>Detayları aç</button><button type="button" className="yd-lead-remove-button" onClick={() => removePreviewLead(lead.id)}>Kaldır</button></div>
                  </div>
                </article>
              ))}
              {visibleLeads.length === 0 && <div className="yd-lead-empty"><strong>Başvuru bulunamadı.</strong><span>Arama veya filtre ölçütlerini değiştirebilirsiniz.</span></div>}
            </div>

            <div className="yd-lead-privacy-note"><strong>Önizleme bilgisi</strong><p>Bu ekrandaki başvurular tamamen temsili verilerdir. Web sitenizdeki formlar şu anda yönetim paneline veri göndermiyor. Gerçek başvuruların alınması için veritabanı, yönetici girişi ve erişim kuralları kurulmalıdır.</p></div>

            {selectedLead && (
              <div className="yd-lead-modal-backdrop" role="presentation" onClick={() => setSelectedLead(null)}>
                <section ref={leadModalRef} className="yd-lead-modal" role="dialog" aria-modal="true" aria-labelledby="yd-lead-modal-title" tabIndex={-1} onClick={(event) => event.stopPropagation()}>
                  <div className="yd-lead-modal-top"><div><p className="yd-eyebrow">BAŞVURU DETAYI</p><h3 id="yd-lead-modal-title">{selectedLead.name}</h3></div><button ref={leadModalCloseButtonRef} type="button" onClick={() => setSelectedLead(null)} aria-label="Detay penceresini kapat">×</button></div>
                  <span className="yd-lead-category-label">{selectedLead.category}</span>
                  <div className="yd-lead-detail-grid"><div><span>Telefon</span><strong>{selectedLead.phone}</strong></div><div><span>Gayrimenkul türü</span><strong>{selectedLead.propertyType}</strong></div><div><span>İlçe</span><strong>{selectedLead.district}</strong></div><div><span>Başvuru tarihi</span><strong>{selectedLead.createdAt}</strong></div><div><span>Takip durumu</span><strong>{selectedLead.status}</strong></div></div>
                  <div className="yd-lead-summary"><span>TALEP ÖZETİ</span><p>{selectedLead.summary}</p></div>
                  <button type="button" className="yd-primary-button" onClick={() => setSelectedLead(null)}>Pencereyi kapat</button>
                </section>
              </div>
            )}
          </section>
        )}
{section === "field-sheet" && <PropertyFieldSheet />}

        {section === "settings" && (
          <section className="yd-content">
            <div className="yd-section-heading"><div><p className="yd-eyebrow">YAYIN VE KİMLİK</p><h2>Site ayarları</h2><p className="yd-muted">Kurumsal site ayarları ve yerel portföy depolama durumu.</p></div></div>
            <div className="yd-settings-list">
              <div><span>Marka adı</span><strong>YESA Realty</strong></div>
              <div><span>Tipografi referansı</span><strong>GFS Didot</strong></div>
              <div><span>Çalışma bölgesi</span><strong>Trabzon</strong></div>
              <div><span>Veritabanı bağlantısı</span><strong className="yd-unavailable">Henüz kurulmadı</strong></div>
              <div><span>Giriş koruması</span><strong>Canlı ortamda ortam değişkenleriyle geçici HTTP Basic Auth</strong></div>
            </div>

            <section className="yd-storage-panel" aria-labelledby="yd-storage-title">
              <div className="yd-storage-heading">
                <div><p className="yd-eyebrow">YEREL DEPOLAMA</p><h3 id="yd-storage-title">Portföy ve fotoğraf güvenliği</h3></div>
                <span className="yd-storage-mode">Bu tarayıcıya özel</span>
              </div>
              <p className="yd-storage-description">Portföy fotoğrafları şu anda bu tarayıcının IndexedDB alanında tutulur. Fotoğraf boyutu yerel portföy fotoğraflarının yaklaşık toplamıdır; tarayıcı kullanım ve kota bilgisi ise bu alan adındaki tüm site verilerini kapsar.</p>
              <div className="yd-storage-metrics">
                <article><span>YEREL PORTFÖY</span><strong>{localPreviewProperties.length.toString().padStart(2, "0")}</strong></article>
                <article><span>FOTOĞRAF</span><strong>{localPreviewPhotoCount.toString().padStart(2, "0")}</strong></article>
                <article><span>FOTOĞRAF BOYUTU · YAKLAŞIK</span><strong>{formatStorageBytes(localPreviewPhotoBytes)}</strong></article>
                <article><span>TARAYICI KULLANIMI / KOTA</span><strong>{browserStorageStatus?.supported ? formatStorageBytes(browserStorageStatus.usage) + " / " + formatStorageBytes(browserStorageStatus.quota) : "Kullanılamıyor"}</strong></article>
              </div>
              <div className="yd-storage-persistence">
                <div>
                  <strong>Otomatik temizlemeye karşı koruma</strong>
                  <p>{browserStorageStatus?.persisted === true
                    ? "Tarayıcı bu site için kalıcı depolamayı kabul etmiş."
                    : browserStorageStatus?.persisted === false
                      ? "Kalıcı depolama henüz verilmemiş; tarayıcı alanı ihtiyaç durumunda temizleyebilir."
                      : browserStorageStatus?.supported === false
                        ? "Bu tarayıcıda depolama durumu okunamıyor veya ilgili API desteklenmiyor."
                        : "Tarayıcı depolama durumu kontrol ediliyor."}</p>
                </div>
                <div className="yd-storage-actions">
                  <button type="button" className="yd-secondary-button" onClick={refreshBrowserStorageStatus} disabled={browserStorageLoading || browserStorageRequesting}>{browserStorageLoading ? "Kontrol ediliyor…" : "Durumu yenile"}</button>
                  <button type="button" className="yd-primary-button" onClick={requestBrowserStoragePersistence} disabled={!browserStorageStatus?.supported || browserStorageStatus.persisted === true || browserStorageRequesting}>{browserStorageRequesting ? "İstek gönderiliyor…" : browserStorageStatus?.persisted === true ? "Depolama koruması etkin" : "Tarayıcıdan koruma iste"}</button>
                  <button type="button" className="yd-secondary-button" onClick={exportPortfolioBackup}>JSON yedeği indir</button>
                </div>
              </div>
              <p className="yd-storage-warning">Bu koruma isteği kabul edilse bile tarayıcıdaki verilerin elle silinmesini veya cihaz kaybını önlemez. Fotoğraflar ve portföy kayıtları ortak sunucuda değildir. Önemli kayıtlar için düzenli JSON yedeği alın; gerçek portföyleri henüz bu önizleme alanına girmeyin.</p>
            </section>
          </section>
        )}

        <footer className="yd-footer"><span>YESA REALTY · YÖNETİM ÖNİZLEMESİ</span><Link href="/">Ana siteye dön ↗</Link></footer>
      </div>
    </main>
  );
}

