import { fetchGraphQL } from '@app/lib/api';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function getGeneralContent(req: NextApiRequest, res: NextApiResponse) {
  try {
    const data = await fetchGraphQL(
      `query {
            generell(id: "6QKM2PePYEl18k21ItYWKA") {
              about
              aboutBild {
                url
                width
                height
              }
              aboutBildMobile {
                url
                width
                height
              }
            }
            teamCollection(limit: 1000) {
              items {
                name
                beschreibung
                order
                profilbild {
                  url
                  width
                  height
                  title
                }
              }
            }
          }`,
    );

    res.status(200).json(data.data);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
