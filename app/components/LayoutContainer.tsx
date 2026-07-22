interface LayoutContainerProps {
  children: React.ReactNode;
}

export default function LayoutContainer({ children }: LayoutContainerProps) {
  return (
    <div className="min-h-screen flex flex-col items-center bg-linear-to-br from-gray-50 to-[#d2d6db] py-[200px]">
      {children}
    </div>
  );
}
