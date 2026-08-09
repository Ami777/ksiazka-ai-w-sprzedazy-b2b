import {FullscreenContent} from "@/book-elements/layout/FullscreenContent/FullscreenContent.tsx";
import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";

const Content = () => (
    <Chapter>
        <FullscreenContent className="medium-print-chapter">
            <div
                className={`w-full h-full`}
                style={{
                    background: 'url("/rocket.jpg")',
                    backgroundPosition: 'center bottom',
                    backgroundSize: 'contain'
                }}
            >
                <div className="full-background-padding flex flex-col items-center justify-around h-full w-full">
                    <h1 className="bold text-white uppercase text-8xl text-center black-contour">
                        JESTEŚ GOTÓW
                    </h1>
                    <h2 className="bold text-yellow-300 uppercase text-6xl text-center black-contour">
                        Powodzenia!
                    </h2>
                </div>
            </div>
        </FullscreenContent>
    </Chapter>
)

export default Content;