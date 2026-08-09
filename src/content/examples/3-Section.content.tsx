import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";

const Content = () => (
    <Chapter
        bookmark={{
            title: 'Vibe Coding',
            bgColor: '#4f1d66',
            textColor: 'white'
        }}
        intro={{
            title: 'WTF is Vibe Coding?!',
            subtitle: 'And why would you care?'
        }}
    >
        <h2 className="toc">Hello!</h2>
    </Chapter>
)

export default Content;