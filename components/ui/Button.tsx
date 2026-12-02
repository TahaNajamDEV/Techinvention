import Link from "next/link";
export default function Button({ href, children }: any) {
  return <Link href={href} className="btn-3d inline-flex items-center justify-center">{children}</Link>
}