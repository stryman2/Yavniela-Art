import Gallery from '@/components/Gallery'

export default async function PaintingPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  return <Gallery initialId={id} />
}
