import AboutHero from "../components/abouthero/abouthero";
import AboutSection from "../components/aboutsection/aboutsection";
import AboutSticky from "../components/aboutsticky/aboutsticky";
import Footer from "../components/footer/footer";

type AboutPageTypes = {
    readonly setContactModalIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
    readonly contactModalIsOpen: boolean;
    readonly navigateWithTransition: (path: string) => void
    readonly isDesktop: boolean;
}

export default function AboutPage({ contactModalIsOpen, setContactModalIsOpen, navigateWithTransition, isDesktop } : AboutPageTypes) {    
    return(
        <div>
            <main 
            className="bg-neutral-50"
        >
            <AboutHero />
            <AboutSection />
            <AboutSticky 
                isDesktop={isDesktop}
            />
        </main>    
        <Footer contactModalIsOpen={contactModalIsOpen} setContactModalIsOpen={setContactModalIsOpen} navigateWithTransition={navigateWithTransition}/>
        </div>
    )
}