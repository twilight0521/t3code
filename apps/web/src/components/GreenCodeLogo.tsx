import logoUrl from "./green-code-cat.webp";

export function GreenCodeLogo({ className }: { readonly className: string }) {
  return <img src={logoUrl} alt="" width={384} height={298} className={className} />;
}
