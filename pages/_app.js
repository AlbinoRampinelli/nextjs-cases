import GlobalStyle from "../src/components/theme/GlobalStype";

function MyApp({ Component, pageProps}) {
    return (
        <>
            <GlobalStyle />
            <Component {...pageProps} />
        </>
    )
}
export default MyApp;