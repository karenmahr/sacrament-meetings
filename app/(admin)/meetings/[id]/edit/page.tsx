import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMeetingById } from '@/app/lib/meetings-db';
import {Suspense} from "react";
import EditMeetingForm from '@/app/components/EditMeetingForm';

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const meeting = await getMeetingById(id);

  if (!meeting) {
    return {
      title: 'Meeting Not Found',
      description: 'The requested sacrament meeting record could not be found.',
    };
  }

return {
    title: `Meeting - ${meeting.date}`, 
    description: `Sacrament meeting minutes and program details.`,
  };
}

async function EditMeetingContent({ params }: Props) {
  const { id } = await params;
  const meeting = await getMeetingById(id);

  if (!meeting) {
    notFound();
  }

  return <EditMeetingForm meeting={meeting} />;
}

export default function EditMeetingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="mb-6 text-2xl font-bold text-slate-900">Edit Meeting</h1>
      <Suspense fallback={<p>Loading meeting...</p>}>
        <EditMeetingContent params={params} />
      </Suspense>
    </main>
  );
}