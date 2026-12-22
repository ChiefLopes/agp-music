import { album, group, songs } from "@/lib/data";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

/**
 * Emits Schema.org JSON-LD graph (`WebSite`, `MusicGroup`, `MusicAlbum`, and
 * `MusicRecording` tracks) so search engines richly index AGP Music, BCS,
 * Brotherhood of the Cross and Star, White Garment Gospel, and Prophecy Fulfilled.
 */
export default function StructuredData() {
  const sameAs = [
    album.streaming.spotify,
    album.streaming.appleMusic,
    album.streaming.youtubeMusic,
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: [
          "AGP Music",
          "AGP",
          "BCS AGP Music",
          "Assemblage of Gospel Propellers",
        ],
        url: SITE_URL,
        inLanguage: "en",
        publisher: { "@id": `${SITE_URL}/#music-group` },
      },
      {
        "@type": "MusicGroup",
        "@id": `${SITE_URL}/#music-group`,
        name: "Assemblage of Gospel Propellers (AGP Music)",
        alternateName: [
          "AGP",
          "AGP Music",
          "A.G.P Music",
          "BCS Gospel Propellers",
          "Assemblage of Gospel Propellers",
        ],
        url: SITE_URL,
        logo: `${SITE_URL}/images/AGPLogo.jpeg`,
        image: `${SITE_URL}/images/banner_new.jpg`,
        email: `mailto:${group.email}`,
        description:
          "Assemblage of Gospel Propellers (AGP Music) is a Brotherhood of the Cross and Star (BCS) white garment gospel music group dedicated to propagating and propelling the Gospel of Jesus Christ through worship and song.",
        genre: [
          "Gospel",
          "White Garment Gospel",
          "Brotherhood of the Cross and Star Music",
          "Worship",
          "Praise",
        ],
        sameAs,
        album: { "@id": `${SITE_URL}/#album-prophecy-fulfilled` },
      },
      {
        "@type": "MusicAlbum",
        "@id": `${SITE_URL}/#album-prophecy-fulfilled`,
        name: album.title,
        datePublished: String(album.year),
        numTracks: songs.length,
        image: `${SITE_URL}/images/banner_new.jpg`,
        url: `${SITE_URL}/music`,
        byArtist: { "@id": `${SITE_URL}/#music-group` },
        genre: ["Gospel", "White Garment Gospel", "BCS Gospel Music"],
        sameAs,
        track: {
          "@type": "ItemList",
          numberOfItems: songs.length,
          itemListElement: songs.map((song, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            item: {
              "@type": "MusicRecording",
              name: song.title,
              position: idx + 1,
              url: song.streaming.spotify,
              byArtist: { "@id": `${SITE_URL}/#music-group` },
              inAlbum: { "@id": `${SITE_URL}/#album-prophecy-fulfilled` },
            },
          })),
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
