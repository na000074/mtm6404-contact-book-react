import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ContactList from './components/ContactList'
import ContactDetails from './components/ContactDetails'
import ContactForm from './components/ContactForm'
import { db } from './db'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <header><Link className="brand" to="/"><span className="brand-icon">C</span> Contact Book</Link><span className="tagline">A little space for your people.</span></header>
      <main>
        {!db ? <section className="panel"><p className="eyebrow">LET’S GET CONNECTED</p><h1>Welcome to your contact book.</h1><p>Add your Firebase configuration in <code>src/db.js</code> to start managing your contacts.</p><p>See the README for setup instructions. No contacts are stored until Firestore is connected.</p></section> :
          <Routes>
            <Route path="/" element={<ContactList />} />
            <Route path="/contacts/new" element={<ContactForm key="new" />} />
            <Route path="/contacts/:id" element={<ContactDetails />} />
            <Route path="/contacts/:id/edit" element={<ContactForm key="edit" />} />
            <Route path="*" element={<section className="panel"><h1>Page not found</h1><Link to="/">All contacts</Link></section>} />
          </Routes>}
      </main>
      <footer>Contact Book <span>Keep your people close.</span></footer>
    </BrowserRouter>
  )
}
export default App
