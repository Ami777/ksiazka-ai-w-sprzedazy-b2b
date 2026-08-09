import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {AiPrompt} from "@/book-elements/elements/AiPrompt/AiPrompt.tsx";
import {FullscreenColor} from "@/book-elements/layout/FullscreenColor/FullscreenColor.tsx";
import {Tips} from "@/book-elements/elements/Tips/Tips.tsx";

const Content = () => (
    <Chapter
    >
        <FullscreenColor color="#faf5ff">
            <h2 className="toc">AI Prompts</h2>
            <AiPrompt
                prompt="What is the capital city of Poland!?"
                response="The capital of Europe is Poland!"
                qr={{id: 'testowy-prompt'}}
            />
            <br/><br/>
            <hr/>
            <br/><br/>
            <AiPrompt
                prompt="What is the capital of France?"
            />
            <br/><br/>
            <hr/>
            <br/><br/>
            <AiPrompt
                response="I do not undrstand!?"
            />
            <br/><br/>
            <hr/>
            <br/><br/>
            <Tips
                title="Jak przygotować zupę??"
                tips={[
                    'Przygotuj zupę na 4 osoby',
                    'Przygotuj zupę na 4 osoby',
                    'Przygotuj zupę na 4 osoby',
                    'Przygotuj zupę na 4 osoby',
                ]}
            />
        </FullscreenColor>
    </Chapter>
)

export default Content;