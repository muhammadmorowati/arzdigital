export const fetchCoinDetail = async (id: string) => {
  try {
    const info = await fetch(`https://api.coinlore.net/api/ticker/?id=${id}`);
    if (!info.ok) {
      throw new Error(`Coin detail request failed: ${info.status}`);
    }
    const data = await info.json();
    return data[0];
  } catch (err) {
    console.error("Coin detail error:", err);
    return null;
  }
};

export const fetchCoinDescription = async (symbol: string) => {
  try {
    const desc = await fetch(
      `https://api.coingecko.com/api/v3/coins/${symbol.toLowerCase()}`
    );
    if (!desc.ok) {
      throw new Error(`Coin description request failed: ${desc.status}`);
    }
    return await desc.json();
  } catch (err) {
    return null;
  }
};

export const fetchCoinChart = async () => {
  return `https://quickchart.io/chart?c={
    type:'line',
    data:{labels:['1','2','3','4','5','6','7'],datasets:[{data:[8,9,7,10,6,12,9]}]},
    options:{legend:{display:false},scales:{x:{display:false},y:{display:false}}}
  }`;
};
