import { BrowserRouter as Router, Route, Routes } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import Home from './pages/Home';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Details from './pages/Details';
import Contact from './pages/Contact';
import NavProvider from './context/providers/NavProvider';
import DestinationsProvider from './context/providers/DestinationsProvider';
import SharedProvider from './context/providers/SharedProvider';
import GalleryProvider from './context/providers/GalleryProvider';
import AnimationsProvider from './context/providers/AnimationsProvider';
import Nav from './components/Nav';
import Navbar from './components/Navbar';
function App() {
	return (
		<Router>
			<NavProvider>
				<GalleryProvider>
					<DestinationsProvider>
						<SharedProvider>
							<AnimationsProvider>
								<HelmetProvider>
									<Navbar />
									<Nav />
									<main>
										<Routes>
											<Route path='/' element={<Home />} />
											<Route path='/about' element={<About />} />
											<Route path='/details/:id' element={<Details />} />
											<Route path='/contact/*' element={<Contact />} />
											<Route path='*' element={<NotFound />} />
										</Routes>
									</main>
								</HelmetProvider>
							</AnimationsProvider>
						</SharedProvider>
					</DestinationsProvider>
				</GalleryProvider>
			</NavProvider>
		</Router>
	);
}

export default App;
