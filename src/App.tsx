import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { BookManagementForm } from './components/BookManagementForm';
import { Dashboard } from './components/Dashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add-book" element={<BookManagementForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
