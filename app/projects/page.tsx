import { Suspense } from "react";
import ProjectGallery from "../_components/ProjectGallery";
import ProjectsBrowser from "../_components/ProjectsBrowser";

// 기존 /projects/ 링크에서도 홈과 같은 갤러리를 보여줍니다.
export default function ProjectsPage() {
  const gallery = <ProjectGallery />;
  return (
    <Suspense fallback={gallery}>
      <ProjectsBrowser>{gallery}</ProjectsBrowser>
    </Suspense>
  );
}
