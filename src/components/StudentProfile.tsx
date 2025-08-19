import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import heroBackground from "@/assets/hero-background.jpg";

interface StudentProfileProps {
  name?: string;
  studentId?: string;
  university?: string;
  major?: string;
}

export const StudentProfile = ({ 
  name = "Võ Duy Khoa", 
  studentId = "22110354", 
  university = "Trường Đại học Sư phạm Kỹ Thuật",
  major = "Công nghệ Phần Mềm"
}: StudentProfileProps) => {
  return (
    <Card className="relative w-full max-w-md overflow-hidden rounded-2xl shadow-lg">
      {/* Background */}
      <div
        className="h-32 w-full bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />

      <CardContent className="relative p-6">
        {/* Avatar */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2">
          <div className="h-24 w-24 rounded-full border-4 border-white bg-gray-300 shadow-md flex items-center justify-center text-xl font-bold">
            {name.charAt(0)}
          </div>
        </div>

        {/* Nội dung */}
        <div className="mt-16 text-center space-y-2">
          <h2 className="text-xl font-semibold">{name}</h2>
          <Badge variant="secondary">MSSV: {studentId}</Badge>
          <p className="text-sm text-muted-foreground">{university}</p>
          <p className="text-sm font-medium">{major}</p>
        </div>
      </CardContent>
    </Card>
  );
};
