/**
 * 地图导航链接生成与坐标校验（可选脚本）
 * 坐标系：高德/腾讯 GCJ-02；百度 BD-09。
 * 注意：百度链接坐标需按 BD-09 转换后再使用，否则定位会偏移。
 */

// 甘肃大致范围（粗校验）：经度 92–111，纬度 32–43
const GANSU_BBOX = { minLng: 92, maxLng: 111, minLat: 32, maxLat: 43 };

function inGansu(lng, lat) {
  return (
    Number.isFinite(lng) && Number.isFinite(lat) &&
    lng >= GANSU_BBOX.minLng && lng <= GANSU_BBOX.maxLng &&
    lat >= GANSU_BBOX.minLat && lat <= GANSU_BBOX.maxLat
  );
}

/**
 * 生成三平台导航链接
 * @param {{name:string, lng:number, lat:number}} from 起点
 * @param {{name:string, lng:number, lat:number}} to   终点
 * @returns {{amap:string, baidu:string, tencent:string}}
 */
function buildMapLinks(from, to) {
  if (!inGansu(from.lng, from.lat) || !inGansu(to.lng, to.lat)) {
    throw new Error('坐标超出甘肃范围，请核对点位');
  }
  const enc = encodeURIComponent;
  return {
    amap: `https://uri.amap.com/navigation?from=${from.lng},${from.lat},${enc(from.name)}&to=${to.lng},${to.lat},${enc(to.name)}&mode=car&policy=1&src=gansu-travel-skill&callnative=1`,
    baidu: `https://api.map.baidu.com/direction?origin=${from.lat},${from.lng}&destination=${to.lat},${to.lng}&mode=driving&region=${enc('甘肃')}&output=html&coord_type=bd09ll&src=gansu-travel-skill`,
    tencent: `https://apis.map.qq.com/uri/v1/routeplan?type=drive&from=${enc(from.name)}&fromcoord=${from.lat},${from.lng}&to=${enc(to.name)}&tocoord=${to.lat},${to.lng}&referer=gansu-travel-skill&policy=1`
  };
}

if (typeof module !== 'undefined') module.exports = { inGansu, buildMapLinks };
