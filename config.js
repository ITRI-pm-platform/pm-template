/* 計畫管理平臺：部署設定
 * apiUrl：Apps Script 後端部署後取得的網址（以 /exec 結尾）。
 * 每個計畫各自部署一份後端，並在此填入該計畫的網址。
 * 目前填入的是範本開發用副本的測試後端，正式套用到新計畫時請改成該計畫的網址。 */
window.PM_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/AKfycbzwtuQ4dCA-oF6OQlD8Yxh-EEj5GksPEMQILB1_GuYWnqDDo4cDVk9jh3lGb9S64ANX/exec'
};
