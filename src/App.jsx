import { BrowserRouter as Router, Route, Routes } from 'react-router';
import { HelmetProvider } from 'react-helmet-async';
import Home from './pages/Home';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Details from './pages/Details';
import Contact from './pages/Contact';
import BlogLayout from './components/blog/BlogLayout';
import Blog from './pages/blog/Blog';
import BlogPost from './pages/blog/BlogPost';
import BlogEditor from './pages/blog/BlogEditor';
import BlogLogin from './pages/blog/BlogLogin';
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
											<Route path='/blog' element={<BlogLayout />}>
												<Route index element={<Blog />} />
												<Route path='login' element={<BlogLogin />} />
												<Route path='new' element={<BlogEditor />} />
												<Route path='edit/:id' element={<BlogEditor />} />
												<Route path=':id' element={<BlogPost />} />
											</Route>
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
