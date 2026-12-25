import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function useListParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParams(changes: Record<string, string | undefined>) {
    const params = new URLSearchParams(searchParams);

    for (const key in changes) {
      const value = changes[key];
      if (value) params.set(key, value);
      else params.delete(key); // empty value: remove it
    }

    router.replace(`${pathname}?${params}`);
  }

  return {
    page: Number(searchParams.get("page") ?? 1),
    get: (key: string) => searchParams.get(key) ?? "", // read one param
    query: searchParams.toString(), // all params, to send to the API
    setParams, // change params
  };
}
