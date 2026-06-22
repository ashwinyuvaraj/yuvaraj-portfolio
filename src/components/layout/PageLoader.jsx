import Skeleton from '../ui/Skeleton';

export default function PageLoader() {
  return (
    <div className="container-page py-24 lg:py-28">
      <Skeleton className="h-3 w-28 mb-4" />
      <Skeleton className="h-10 w-2/3 mb-3" />
      <Skeleton className="h-4 w-1/2 mb-12" />
      <div className="grid sm:grid-cols-2 gap-6">
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
        <Skeleton className="h-40" />
      </div>
    </div>
  );
}
