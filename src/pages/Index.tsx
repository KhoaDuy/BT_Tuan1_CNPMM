import { StudentProfile } from "@/components/StudentProfile";

const Index = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
    <StudentProfile 
      name = "Võ Duy 	Khoa"
      studentId = "22110354"
      university = "Trường Đại học Sư phạm Kỹ Thuật"
      major = "Công nghệ Phần Mềm"
    />
    </div>
  );
};

export default Index;
