import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Edit3,
  ExternalLink,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { UI_TEXT, t } from '../data/translations';
import { Language, SchemeOpportunity, SourceStatus } from '../types/disha';
import {
  daysSinceVerified,
  getTodayISO,
  isNeedsVerification,
} from '../utils/eligibility';

interface FacilitatorDataCheckProps {
  lang: Language;
  schemes: SchemeOpportunity[];
  onUpdateScheme: (updated: SchemeOpportunity) => void;
  onReplaceAllSchemes: (next: SchemeOpportunity[]) => void;
  onResetDefaults: () => void;
}

export const FacilitatorDataCheck: React.FC<FacilitatorDataCheckProps> = ({
  lang,
  schemes,
  onUpdateScheme,
  onReplaceAllSchemes,
  onResetDefaults,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editStatus, setEditStatus] = useState<SourceStatus>('verified');
  const [editDeadlineNoteEn, setEditDeadlineNoteEn] = useState('');
  const [editDeadlineNoteKn, setEditDeadlineNoteKn] = useState('');
  const [importMessage, setImportMessage] = useState<{
    type: 'ok' | 'err';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const flaggedCount = schemes.filter((s) =>
    isNeedsVerification(s.lastVerifiedDate)
  ).length;
  const freshCount = schemes.length - flaggedCount;

  const startEditing = (scheme: SchemeOpportunity) => {
    setEditingId(scheme.id);
    setEditDate(scheme.lastVerifiedDate);
    setEditStatus(scheme.sourceStatus);
    setEditDeadlineNoteEn(scheme.deadlineNote.en);
    setEditDeadlineNoteKn(scheme.deadlineNote.kn);
  };

  const handleSaveEdit = (scheme: SchemeOpportunity) => {
    onUpdateScheme({
      ...scheme,
      lastVerifiedDate: editDate || getTodayISO(),
      sourceStatus: editStatus,
      deadlineNote: {
        en: editDeadlineNoteEn.trim() || scheme.deadlineNote.en,
        kn: editDeadlineNoteKn.trim() || scheme.deadlineNote.kn,
      },
    });
    setEditingId(null);
  };

  const handleMarkVerifiedToday = (scheme: SchemeOpportunity) => {
    onUpdateScheme({
      ...scheme,
      lastVerifiedDate: getTodayISO(),
    });
  };

  const handleExportJson = () => {
    const json = JSON.stringify(schemes, null, 2);
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `disha-schemes-${getTodayISO()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleExportCsv = () => {
    const headers = [
      'id',
      'title_en',
      'title_kn',
      'portalName',
      'portalUrl',
      'lastVerifiedDate',
      'sourceStatus',
      'minEducation',
      'minAge',
      'maxAge',
      'deadlineNote_en',
    ];
    const escapeCsv = (val: string | number) =>
      `"${String(val).replace(/"/g, '""')}"`;

    const rows = schemes.map((s) =>
      [
        s.id,
        s.title.en,
        s.title.kn,
        s.portalName,
        s.portalUrl,
        s.lastVerifiedDate,
        s.sourceStatus,
        s.minEducation,
        s.minAge,
        s.maxAge,
        s.deadlineNote.en,
      ]
        .map(escapeCsv)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `disha-schemes-${getTodayISO()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportJsonFile = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      if (
        !Array.isArray(parsed) ||
        parsed.length === 0 ||
        !parsed.every(
          (item) =>
            item &&
            typeof item.id === 'string' &&
            item.title &&
            typeof item.title.en === 'string' &&
            typeof item.portalUrl === 'string' &&
            typeof item.lastVerifiedDate === 'string'
        )
      ) {
        throw new Error('Invalid schema');
      }
      onReplaceAllSchemes(parsed as SchemeOpportunity[]);
      setImportMessage({
        type: 'ok',
        text: t(UI_TEXT.dataCheck.importSuccess, lang),
      });
    } catch {
      setImportMessage({
        type: 'err',
        text: t(UI_TEXT.dataCheck.importError, lang),
      });
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <section aria-labelledby="datacheck-heading" className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <h1
            id="datacheck-heading"
            className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
          >
            {t(UI_TEXT.dataCheck.heading, lang)}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-700 leading-relaxed">
            {t(UI_TEXT.dataCheck.subheading, lang)}
          </p>
        </div>

        {/* Export / Import Controls */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.dataCheck.exportJson, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.dataCheck.exportCsv, lang)}</span>
          </button>

          <label className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.dataCheck.importJson, lang)}</span>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleImportJsonFile}
              className="sr-only"
            />
          </label>

          <button
            type="button"
            onClick={onResetDefaults}
            className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-700 text-sm font-semibold inline-flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t(UI_TEXT.dataCheck.resetDefaults, lang)}</span>
          </button>
        </div>
      </div>

      {importMessage && (
        <div
          className={`rounded-xl border p-3.5 text-sm font-semibold ${
            importMessage.type === 'ok'
              ? 'bg-teal-50 border-teal-200 text-teal-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {importMessage.text}
        </div>
      )}

      {/* Editorial Metric Strip */}
      <div className="grid grid-cols-3 gap-3 sm:gap-5">
        <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-semibold text-slate-500">
            {t(UI_TEXT.dataCheck.totalSchemes, lang)}
          </div>
          <div className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {schemes.length}
          </div>
        </div>
        <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-semibold text-amber-700">
            {t(UI_TEXT.dataCheck.needsReview, lang)}
          </div>
          <div className="mt-1 text-2xl sm:text-3xl font-bold text-amber-700 tabular-nums">
            {flaggedCount}
          </div>
        </div>
        <div className="bg-white border border-stone-200 rounded-2xl p-4 sm:p-5">
          <div className="text-xs font-semibold text-[#0F766E]">
            {t(UI_TEXT.dataCheck.verifiedFresh, lang)}
          </div>
          <div className="mt-1 text-2xl sm:text-3xl font-bold text-[#0F766E] tabular-nums">
            {freshCount}
          </div>
        </div>
      </div>

      {/* Scheme Verification Rows */}
      <div className="space-y-4">
        {schemes.map((scheme) => {
          const daysAgo = daysSinceVerified(scheme.lastVerifiedDate);
          const flagged = isNeedsVerification(scheme.lastVerifiedDate);
          const isEditing = editingId === scheme.id;

          return (
            <div
              key={scheme.id}
              className={`bg-white rounded-2xl border p-5 space-y-4 ${
                flagged ? 'border-amber-300' : 'border-stone-200'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold">
                    {flagged ? (
                      <span className="inline-flex items-center gap-1 text-amber-700">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(UI_TEXT.dataCheck.flaggedBadge, lang)}</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#0F766E]">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(UI_TEXT.dataCheck.freshBadge, lang)}</span>
                      </span>
                    )}
                    <span className="text-stone-400" aria-hidden="true">·</span>
                    <span className="text-slate-600 tabular-nums">
                      {t(UI_TEXT.step2.lastVerifiedLabel, lang)}: {scheme.lastVerifiedDate} ({daysAgo}{' '}
                      {t(UI_TEXT.dataCheck.daysAgo, lang)})
                    </span>
                    <span className="text-stone-400" aria-hidden="true">·</span>
                    <span
                      className={
                        scheme.sourceStatus === 'verified'
                          ? 'text-[#0F766E]'
                          : 'text-amber-700'
                      }
                    >
                      {scheme.sourceStatus === 'verified'
                        ? t(UI_TEXT.step2.verifiedRule, lang)
                        : t(UI_TEXT.step2.unconfirmedDeadline, lang)}
                    </span>
                  </div>

                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {t(scheme.title, lang)}
                  </h2>

                  <div className="text-xs sm:text-sm text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-slate-800">{scheme.portalName}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={scheme.portalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0F766E] underline underline-offset-4 inline-flex items-center gap-1"
                    >
                      <span>{scheme.portalUrl}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700">
                    {t(scheme.deadlineNote, lang)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleMarkVerifiedToday(scheme)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-xs sm:text-sm font-semibold whitespace-nowrap"
                  >
                    {t(UI_TEXT.dataCheck.markVerifiedToday, lang)}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      isEditing ? setEditingId(null) : startEditing(scheme)
                    }
                    className="min-h-[44px] px-3.5 py-2 rounded-xl border border-stone-300 bg-white hover:bg-stone-100 text-slate-800 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Edit3 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t(UI_TEXT.dataCheck.editDetails, lang)}</span>
                  </button>
                </div>
              </div>

              {isEditing && (
                <div className="pt-4 border-t border-stone-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">
                      {t(UI_TEXT.step2.lastVerifiedLabel, lang)}
                    </span>
                    <input
                      type="date"
                      value={editDate}
                      onChange={(e) => setEditDate(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-[#FAFAF9] text-sm text-slate-900"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">
                      Source Status
                    </span>
                    <select
                      value={editStatus}
                      onChange={(e) =>
                        setEditStatus(e.target.value as SourceStatus)
                      }
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-[#FAFAF9] text-sm text-slate-900"
                    >
                      <option value="verified">
                        {t(UI_TEXT.step2.verifiedRule, lang)}
                      </option>
                      <option value="unconfirmed_deadline">
                        {t(UI_TEXT.step2.unconfirmedDeadline, lang)}
                      </option>
                    </select>
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">
                      Deadline / Portal Note (English)
                    </span>
                    <input
                      type="text"
                      value={editDeadlineNoteEn}
                      onChange={(e) => setEditDeadlineNoteEn(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-[#FAFAF9] text-sm text-slate-900"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-xs font-semibold text-slate-700">
                      Deadline / Portal Note (ಕನ್ನಡ)
                    </span>
                    <input
                      type="text"
                      value={editDeadlineNoteKn}
                      onChange={(e) => setEditDeadlineNoteKn(e.target.value)}
                      className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-stone-300 bg-[#FAFAF9] text-sm text-slate-900"
                    />
                  </label>

                  <div className="sm:col-span-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(scheme)}
                      className="min-h-[44px] px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#115E59] text-white text-sm font-semibold"
                    >
                      {t(UI_TEXT.dataCheck.saveChanges, lang)}
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="min-h-[44px] px-4 py-2 rounded-xl border border-stone-300 bg-white text-slate-700 text-sm font-semibold"
                    >
                      {t(UI_TEXT.dataCheck.cancel, lang)}
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
