import axios from 'axios';
import semver from 'semver';
import pkg from '../../package.json';

const CHECK_URL = 'https://api.github.com/repos/LeoPortillaDev/XStreaming-Pro/releases';
const APK_ASSET_PATTERN = /\.apk$/i;
const PROD_ASSET_PATTERN = /(prod|release)/i;

const formatMdString = (md: string) => {
  return md
    .replace(/##\s/g, '')
    .replace(/\r\n---\r\n/g, '\n')
    .replace(/\[([^\]]+)\]$([^)]+)$/g, '$1')
    .replace(/\r\n/g, '\n')
    .replace(/^-\s/gm, '• ');
};

const updater = () => {
  const {version} = pkg;
  return new Promise(resolve => {
    axios
      .get(CHECK_URL)
      .then(res => {
        if (res.status === 200) {
          const releases = Array.isArray(res.data) ? res.data : [];
          const latest = releases
            .filter((release: any) => !release?.draft)
            .map((release: any) => ({
              release,
              version: semver.valid(semver.coerce(release?.tag_name)),
            }))
            .filter((item: any) => item.version)
            .sort((a: any, b: any) => semver.rcompare(a.version, b.version))[0];

          if (latest) {
            const latestRelease = latest.release;
            const latestVer = latest.version;
            const updateText = formatMdString(latestRelease.body || '');
            const assets = Array.isArray(latestRelease.assets) ? latestRelease.assets : [];
            const apkAsset =
              assets.find(
                (asset: any) =>
                  APK_ASSET_PATTERN.test(asset?.name || '') &&
                  PROD_ASSET_PATTERN.test(asset?.name || ''),
              ) ||
              assets.find((asset: any) =>
                APK_ASSET_PATTERN.test(asset?.name || ''),
              );
            if (latestVer && semver.gt(latestVer, version)) {
              // Have new version
              resolve({
                latestVer,
                version,
                updateText,
                url: latestRelease.html_url,
                pageUrl: latestRelease.html_url,
                apkUrl: apkAsset?.browser_download_url || '',
                apkName: apkAsset?.name || '',
              });
            }
          } else {
            resolve(false);
          }
        } else {
          resolve(false);
        }
      })
      .catch(e => {
        console.log('Check version error:', e);
        resolve(false);
      });
  });
};

export default updater;
