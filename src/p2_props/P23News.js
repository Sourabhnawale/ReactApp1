import NewsContent from "./P24NewsContent";

export default function P23News() {

    const vtitle = "Sports"
    const vcontent = "World Sports News"
    const vbtn = "Sports..."

    const news = { title:"Movies", content:"Top 10 Movies", btn:"Next 10"}

    return (
        <div id="container">
            <div className="row">
                <NewsContent
                    title="Politics"
                    content="Indian Politics Update..."
                    btn="More Politics" />

                <NewsContent
                    title={vtitle}
                    content={vcontent}
                    btn={vbtn} />
   
                <NewsContent
                    title={news.title}
                    content={news.content}
                    btn={news.btn} />
            </div>
        </div>
    )
}