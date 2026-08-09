import {Chapter} from "@/book-elements/layout/Chapter/Chapter.tsx";
import NumberedList from "@/book-elements/elements/NumberedList/NumberedList.tsx";

const Content = () => (
    <Chapter
    >
        <NumberedList
            items={[
                {
                    title: 'Załóż plan',
                    description: 'Załóż plan na wizytę.'
                },
                {
                    title: 'Zrealizuj plan',
                    description: 'Załóż plan na wizytę.'
                },
                {
                    title: 'Sprawdź cxy działa!',
                    description: 'I jak Ci poszło :) ?'
                },

            ]}
        />
    </Chapter>
)

export default Content;