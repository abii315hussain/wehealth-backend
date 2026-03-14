const cheerio = require('cheerio');
const axios = require('axios');

export const getAppInfo = async (AXIOS_OPTIONS) => {
    const { data } = await axios.get(
        `https://play.google.com/store/apps/details`,
        AXIOS_OPTIONS
    );

    let $ = cheerio.load(data);

    return {
        title: $('.Fd93Bb')?.text().trim(),
        categories: Array.from($('.Uc6QCc > div > div')).map((el) => {
            const link = `https://play.google.com${$(el)
                .find(' a')
                ?.attr('href')}`;
            const categoryId = link.slice(link.indexOf('category/') + 9);
            return {
                name: $(el).find('span')?.text().trim(),
                link,
                categoryId,
            };
        }),
    };

    // return {
    //     productInfo: {
    //         title: $('.Fd93Bb')?.text().trim(),
    //         authors: Array.from($('.Vbfug')).map((el) => ({
    //             name: $(el).find('a > span')?.text().trim(),
    //             link: `https://play.google.com${$(el).find('a')?.attr('href')}`,
    //         })),
    //         extensions: Array.from($('.UIuSk')).map((el) => el),
    //         rating: parseFloat($('.TT9eCd')?.text().trim()) || 'No rating',
    //         reviews: $('.wVqUob:first-child .g1rdde')?.text().trim(),
    //         contentRating: {
    //             text: $('.wVqUob:last-child .g1rdde > span')?.text().trim(),
    //             thumbnail: $('.wVqUob:last-child .ClM7O > img')
    //                 ?.attr('srcset')
    //                 ?.slice(0, -3),
    //         },
    //         downloads: $('.wVqUob:nth-child(2) .ClM7O')?.text().trim(),
    //         thumbnail: $('.l8YSdd > img')?.attr('srcset')?.slice(0, -3),
    //         offers: {
    //             text: $('.VAgTTd button')?.attr('aria-label'),
    //             link: $(".VAgTTd button meta[itemprop='url']")?.attr('content'),
    //             price: $(".VAgTTd button meta[itemprop='price']")?.attr(
    //                 'content'
    //             ),
    //         },
    //     },
    //     media: {
    //         video: {
    //             thumbnail: $('.oiEt0d')?.attr('src'),
    //             link: $('.IZOk1 button')?.attr('data-trailer-url'),
    //         },
    //         images: Array.from($('.ULeU3b img')).map((el) =>
    //             $(el)?.attr('srcset')?.slice(0, -3)
    //         ),
    //     },
    //     aboutThisApp: {
    //         snippet: $('.bARER')?.text().trim(),
    //     },
    //     badges: Array.from($('.Uc6QCc > div > button')).map((el) => ({
    //         name: $(el).find('span')?.text().trim(),
    //     })),
    //     categories: Array.from($('.Uc6QCc > div > div')).map((el) => {
    //         const link = `https://play.google.com${$(el)
    //             .find(' a')
    //             ?.attr('href')}`;
    //         const categoryId = link.slice(link.indexOf('category/') + 9);
    //         return {
    //             name: $(el).find('span')?.text().trim(),
    //             link,
    //             categoryId,
    //         };
    //     }),
    //     updatedOn: $('.TKjAsc .xg1aie')?.text().trim(),
    //     dataSafety: Array.from($('.wGcURe')).map((el) => {
    //         const subtext =
    //             $(el).find('.jECfAf')?.text().trim() || 'No subtext';
    //         return {
    //             text: $(el)?.text().trim().replace(subtext, ''),
    //             subtext,
    //             link: $(el).find('.jECfAf a')?.attr('href') || 'No link',
    //         };
    //     }),
    //     whatsNew: {
    //         snippet: $("c-wiz[jsrenderer='q8s33d'] .SfzRHd")?.text().trim(),
    //     },
    //     reviews: Array.from($('.EGFGHd')).map((el) => ({
    //         title: $(el).find('.X5PpBb')?.text().trim(),
    //         avatar: $(el).find('.gSGphe > img')?.attr('srcset')?.slice(0, -3),
    //         rating: parseInt(
    //             $(el).find('.Jx4nYe > div')?.attr('aria-label')?.slice(6)
    //         ),
    //         snippet: $(el).find('.h3YV2d')?.text().trim(),
    //         likes: parseInt($(el).find('.AJTPZc')?.text().trim()),
    //         date: $(el).find('.bp9Aid')?.text().trim(),
    //         response: $(el).find('.ocpBU .I6j64d')?.text().trim()
    //             ? {
    //                   title: $(el).find('.ocpBU .I6j64d')?.text().trim(),
    //                   snippet: $(el).find('.ocpBU .ras4vb')?.text().trim(),
    //                   date: $(el).find('.ocpBU .I9Jtec')?.text().trim(),
    //               }
    //             : 'No response',
    //     })),
    //     developerContact: {
    //         website: $(
    //             "c-wiz[jsrenderer='Grlxwe'] .SfzRHd .KC1dQ:nth-child(1) .Si6A0c"
    //         )?.attr('href'),
    //         email: $(
    //             "c-wiz[jsrenderer='Grlxwe'] .SfzRHd .KC1dQ:nth-child(2) .Si6A0c"
    //         )
    //             ?.attr('href')
    //             .replace('mailto:', ''),
    //         address: $(
    //             Array.from(
    //                 $("c-wiz[jsrenderer='Grlxwe'] .SfzRHd .KC1dQ .xFVDSb")
    //             ).find((el) => $(el)?.text().trim() === 'Address')
    //         )
    //             .parent()
    //             .find('.pSEeg')
    //             ?.text()
    //             .trim(),
    //         privacyPolicy: $(
    //             "c-wiz[jsrenderer='Grlxwe'] .SfzRHd .KC1dQ:last-child .Si6A0c"
    //         )?.attr('href'),
    //     },
    //     similarApps: Array.from($("c-wiz[jsrenderer='G2gJT'] .HcyOxe")).map(
    //         (block) => ({
    //             categoryTitle: $(block).find('.cswwxf h2')?.text().trim(),
    //             seeMoreLink: `https://play.google.com${$(block)
    //                 .find('.cswwxf a')
    //                 ?.attr('href')}`,
    //             items: Array.from($(block).find('.fUtUMc')).map((app) => {
    //                 const link = `https://play.google.com${$(app)
    //                     .find('.Si6A0c')
    //                     ?.attr('href')}`;
    //                 const appId = link.slice(link.indexOf('?id=') + 4);
    //                 return {
    //                     title: $(app).find('.DdYX5')?.text().trim(),
    //                     link,
    //                     developer: $(app).find('.wMUdtb')?.text().trim(),
    //                     rating:
    //                         parseFloat($(app).find('.w2kbF')?.text().trim()) ||
    //                         'No rating',
    //                     thumbnail: $(app)
    //                         .find('.T75of')
    //                         ?.attr('srcset')
    //                         ?.slice(0, -3),
    //                     appId,
    //                 };
    //             }),
    //         })
    //     ),
    // };
};
