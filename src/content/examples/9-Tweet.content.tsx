import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import {Tweet} from "@/book-elements/elements/Tweet/Tweet.tsx";

const Content = () => (
    <Chapter
        intro={{
            title: 'Tweet',
            subtitle: 'Czy tam X (D)'
        }}
    >
        <h2 className="toc">Co na to eksperci??</h2>
        <Tweet
            authorAvatar="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            authorName="John Doe"
            authorHandle="@johndoe"
            date="2023-01-01"
        >
            Jestem ekspertem! Wiem co mówię!
        </Tweet>
        <Tweet
            authorAvatar="https://cdn-icons-png.flaticon.com/512/149/149071.png"
            authorName="Jakub K"
            authorHandle="@johndoe"
            date="2023-01-01"
        >
            Nie, nie, ja jestem lepszym ekspertem!
        </Tweet>
    </Chapter>
)

export default Content;