import { ChatUI } from "@/components/ChatUI";
import { PageContainer } from "@/components/ui/page-container";

export default function ChatPage() {
  return (
    <PageContainer className="pb-16 pt-8 sm:pt-10">
      <ChatUI />
    </PageContainer>
  );
}
