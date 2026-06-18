import axios from 'axios';
import { NextApiRequest, NextApiResponse } from 'next';

const handle = async (req: NextApiRequest, res: NextApiResponse) => {
  const { selectedAmount } = req.query;

  function getValue(
    param: string | string[] | undefined,
    fallback: string | string[] | undefined
  ) {
    return param !== undefined && param !== 'undefined' && param !== ''
      ? param
      : fallback !== undefined && fallback !== 'undefined' && fallback !== ''
      ? fallback
      : '-';
  }

  const oa_utm_campaign = getValue(
    req.query.utm_campaign,
    req.query.oa_utm_campaign
  );
  const oa_utm_medium = getValue(req.query.utm_medium, req.query.oa_utm_medium);
  const utm_source = getValue(req.query.utm_source, req.query.oa_utm_source);
  const vmd = getValue(req.query.vmd, req.query.oa_vmd);
  const uqaid = getValue(req.query.uqaid, req.query.oa_uqaid);
  const utm_adid = getValue(req.query.utm_adid, req.query.oa_utm_adid);

  console.error('vmd is ', req.query.vmd || req?.query?.oa_vmd);

  const response = await axios.get(
    `https://secure.everyaction.com/v1/Forms/hO3C90QpikiRGv-oc74gPQ2?amtopts=35,65,115,225&oa_utm_campaign=${oa_utm_campaign}&oa_utm_medium=${oa_utm_medium}&oa_utm_source=${utm_source}&oa_vmd=${vmd}&oa_uqaid=${uqaid}&oa_utm_adid=${utm_adid}`
  );

  let sendResponse = response.data;

  if (sendResponse && sendResponse?.form_elements?.length > 0) {
    sendResponse.form_elements[1].children[1].default_value = selectedAmount
      ? `${selectedAmount}`
      : 'other';

    sendResponse.form_elements[1].children[1].options = {
      '35.00': null,
      '65.00': null,
      '115.00': null,
      '225.00': null,
      other: 'Other',
    };

    res.send(sendResponse);
  } else {
    res.send(sendResponse);
  }
};

export default handle;
