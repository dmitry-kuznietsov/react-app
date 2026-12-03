import { MainLayout } from '@/components/MainLayout';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HomePage } from '@/Pages/HomePage';
import { NotFoundPage } from '@/Pages/NotFoundPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/forbidden" element={<div>Forbidden</div>} />
          <Route path="/addquestion" element={<div>Add Question</div>} />
          <Route path="/question/:id" element={<div>Question Page</div>} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
