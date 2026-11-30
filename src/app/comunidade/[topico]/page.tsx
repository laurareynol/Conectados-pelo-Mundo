import { topics } from "@/data/topics";
import { TopicDetail } from "./TopicDetail";

export function generateStaticParams() {
  return topics.map((t) => ({ topico: t.slug }));
}

export default async function TopicPage({ params }: { params: Promise<{ topico: string }> }) {
  const { topico } = await params;
  return <TopicDetail slug={topico} />;
}
