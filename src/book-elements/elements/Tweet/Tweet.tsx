import {Img} from "@/book-elements/elements/Img/Img.tsx";
import {Heart, MessageCircle, Repeat} from "lucide-react";
import {ReactNode} from "react";
import {useInstanceCounter} from "@/hooks/use-instance-counter.ts";

export type TweetData = {
    authorName: string
    authorHandle?: string
    authorAvatar?: string
    content?: string
    date: string
    likes?: number
    retweets?: number
    replies?: number
}

export const Tweet = (tweet: TweetData & { children?: ReactNode }) => {
    const anonNumber = useInstanceCounter('tweet_anon', !tweet.authorAvatar);

    return (
        <div className="border rounded-xl p-4 shadow-sm bg-white-by-medium mb-5 break-inside-avoid-page">
            {/* Tweet header */}
            <div className="flex items-center mb-3 break-inside-avoid-page">
                <Img
                    src={tweet.authorAvatar || `/anon${anonNumber % 5}.jpeg`}
                    className={`rounded-full mr-3 w-[45px] h-[45px] ${tweet.authorAvatar ? "" : "blur-xs"}`}
                />
                <div>
                    <div className="font-bold">{tweet.authorName}</div>
                    <div
                        className={`text-gray-500 text-sm ${tweet.authorHandle ? "" : "blur-xs"}`}>{tweet.authorHandle ?? '@author'}</div>
                </div>
            </div>

            {/* Tweet content */}
            <div className="mb-4 text-sm whitespace-pre-wrap break-words">{tweet.children ?? tweet.content}</div>

            {/* Tweet date */}
            <div className="text-gray-500 text-sm mb-3">{tweet.date}</div>

            {/* Tweet metrics */}
            <div className="flex border-t pt-3 text-gray-500 text-sm">
                <div className="flex items-center mr-6">
                    <MessageCircle className="h-4 w-4 mr-1"/>
                    <span className="blur-xs">{tweet.replies ?? 123}</span>
                </div>
                <div className="flex items-center mr-6">
                    <Repeat className="h-4 w-4 mr-1"/>
                    <span className="blur-xs">{tweet.retweets ?? 123}</span>
                </div>
                <div className="flex items-center">
                    <Heart className="h-4 w-4 mr-1"/>
                    <span className="blur-xs">{tweet.likes ?? 123}</span>
                </div>
            </div>
        </div>
    );
}