import CareerJobDetail from '@/components/careers/CareerJobDetail'

export default function CareerDetailRoute(props: any) {
  const jobId = props?.params?.id
  return <CareerJobDetail jobId={typeof jobId === 'string' ? jobId : Array.isArray(jobId) ? jobId[0] || '' : ''} />
}
