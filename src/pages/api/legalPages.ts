import { fetchGraphQL } from '@app/lib/api';
import { NextApiRequest, NextApiResponse } from 'next';

export default async function legalPages(req: NextApiRequest, res: NextApiResponse) {
  try {
    const data = await fetchGraphQL(
      `query {
        generell(id: "6QKM2PePYEl18k21ItYWKA") {
            impressum
            datenschutz
        }
      }`,
    );

    res.status(200).json(data.data.generell);
  } catch (error) {
    res.status(500).json({ error: 'Internal Server Error' });
  }
}
