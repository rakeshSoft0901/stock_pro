import { Injectable } from '@nestjs/common';
import { execSync } from "child_process";
import fs from "fs";


const HEADERS = {
  'Connection': 'keep-alive',
  'Cache-Control': 'max-age=0',
  'DNT': '1',
  'Upgrade-Insecure-Requests': '1',
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0.3945.79 Safari/537.36',
  'Sec-Fetch-User': '?1',
  'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9',
  'Sec-Fetch-Site': 'none',
  'Sec-Fetch-Mode': 'navigate',
  'Accept-Encoding': 'gzip, deflate, br',
  'Accept-Language': 'en-US,en;q=0.9,hi;q=0.8',
}

const CURL_HEADERS = `-H "authority: beta.nseindia.com" -H "cache-control: max-age=0" -H "dnt: 1" -H "upgrade-insecure-requests: 1" -H "user-agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/79.0.3945.117 Safari/537.36" -H "sec-fetch-user: ?1" -H "accept: text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9" -H "sec-fetch-site: none" -H "sec-fetch-mode: navigate" -H "accept-language: en-US,en;q=0.9,hi;q=0.8" --compressed`;


@Injectable()
export class NseDataService {

 encode(url:string) {
    if (url.includes("%26") || url.includes("%20")) {
      return url;
    }
    return encodeURI(url);
  }

  refreshCookies() {
    try {
      execSync(`curl -c cookies.txt "https://www.nseindia.com" ${ CURL_HEADERS }`);
      execSync(`curl -b cookies.txt -c cookies.txt "https://www.nseindia.com/option-chain" ${ CURL_HEADERS }`);
    } catch (err) {
      console.error("Error refreshing cookies:", err);
    }
  }

  nsefetch(url:string) {
    if (!fs.existsSync("cookies.txt")) {
      this.refreshCookies();
    }
    
    const encodedUrl = this.encode(url);
    const cmd = `curl -b cookies.txt "${encodedUrl}" ${CURL_HEADERS}`;
    let raw = "";
    try {
      raw = execSync(cmd).toString();
      return JSON.parse(raw);
    } catch (err) {
      // First failure → refresh cookies
      this.refreshCookies();
      try {
        raw = execSync(cmd).toString();
        return JSON.parse(raw);
      } catch (err2) {
        return {};
      }
    }
  }
}
