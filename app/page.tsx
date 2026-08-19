import ChatInput from "./components/ChatInput";
import PdfUploader from "./components/PdfUploader";

export default function Home() {
  return (
    <main className="flex flex-col justify-center items-center">
      <PdfUploader />
      <ChatInput />
    </main>
  );
}
