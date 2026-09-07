import ChatConversation from "./components/ChatConversation";
import Sidebar from "./components/Sidebar";

export default function Home() {
  return (
    <main className="flex h-screen w-screen overflow-hidden">
      <Sidebar />
      <ChatConversation />
    </main>
  );
}
