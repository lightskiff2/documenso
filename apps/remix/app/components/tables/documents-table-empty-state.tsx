import { msg } from '@lingui/core/macro';
import { useLingui } from '@lingui/react';
import { Bird, CheckCircle2 } from 'lucide-react';
import { match } from 'ts-pattern';

import { ExtendedDocumentStatus } from '@documenso/prisma/types/extended-document-status';

export type DocumentsTableEmptyStateProps = { status: ExtendedDocumentStatus; onlyMyDocuments?: boolean };

export const DocumentsTableEmptyState = ({ status, onlyMyDocuments }: DocumentsTableEmptyStateProps) => {
  const { _ } = useLingui();

  const {
    title,
    message,
    icon: Icon,
  } = match([status, onlyMyDocuments])
    .with([ExtendedDocumentStatus.ALL, true], () => ({
      title: msg`No documents found`,
      message: msg`Current filter conditions have no documents, try clearing the filter.`,
      icon: Bird,
    }))
    .with([ExtendedDocumentStatus.COMPLETED, true], () => ({
      title: msg`No completed documents found`,
      message: msg`Current filter conditions have no completed documents, try clearing the filter.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.DRAFT, true], () => ({
      title: msg`No drafts found`,
      message: msg`Current filter conditions have no drafts, try clearing the filter.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.INBOX, true], () => ({
      title: msg`No inbox documents found`,
      message: msg`Current filter conditions have no inbox documents, try clearing the filter.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.PENDING, true], () => ({
      title: msg`No pending documents found`,
      message: msg`Current filter conditions have no pending documents, try clearing the filter.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.REJECTED, true], () => ({
      title: msg`No rejected documents found`,
      message: msg`Current filter conditions have no rejected documents, try clearing the filter.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.COMPLETED, false], () => ({
      title: msg`Nothing to do`,
      message: msg`There are no completed documents yet. Documents that you have created or received will appear here once completed.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.DRAFT, false], () => ({
      title: msg`No active drafts`,
      message: msg`There are no active drafts at the current moment. You can upload a document to start drafting.`,
      icon: CheckCircle2,
    }))
    .with([ExtendedDocumentStatus.ALL, false], () => ({
      title: msg`We're all empty`,
      message: msg`You have not yet created or received any documents. To create a document please upload one.`,
      icon: Bird,
    }))
    .otherwise(() => ({
      title: msg`Nothing to do`,
      message: msg`All documents have been processed. Any new documents that are sent or received will show here.`,
      icon: CheckCircle2,
    }));

  return (
    <div
      className="text-muted-foreground/60 flex h-60 flex-col items-center justify-center gap-y-4"
      data-testid="empty-document-state"
    >
      <Icon className="h-12 w-12" strokeWidth={1.5} />

      <div className="text-center">
        <h3 className="text-lg font-semibold">{_(title)}</h3>

        <p className="mt-2 max-w-[60ch]">{_(message)}</p>
      </div>
    </div>
  );
};
