export const BOOKS = [
  // 文学
  {id:"L01", title:"雪の頁", author:"三島 雫", category:"文学", tags:["novel"], spineColor:"#9bbcff", size:"M"},
  {id:"L02", title:"夜明けの比喩", author:"夏目 透", category:"文学", tags:["novel"], spineColor:"#ffd59b", size:"M"},
  {id:"L03", title:"短編の海", author:"川端 玲", category:"文学", tags:["short"], spineColor:"#b8ffcf", size:"S"},
  {id:"L04", title:"言葉の骨格", author:"太宰 祈", category:"文学", tags:["essay"], spineColor:"#ff9bb0", size:"S"},
  {id:"L05", title:"孤独の輪郭", author:"村上 朔", category:"文学", tags:["novel"], spineColor:"#c59bff", size:"M"},
  {id:"L06", title:"透明な午後", author:"梶井 澪", category:"文学", tags:["novel"], spineColor:"#9bffe9", size:"M"},
  {id:"L07", title:"掌編工場", author:"芥川 渚", category:"文学", tags:["short"], spineColor:"#ffe69b", size:"S"},
  {id:"L08", title:"詩の温度", author:"谷川 灯", category:"文学", tags:["poem"], spineColor:"#9bffb1", size:"S"},
  {id:"L09", title:"物語の作法", author:"小川 連", category:"文学", tags:["craft"], spineColor:"#9bd2ff", size:"M"},
  {id:"L10", title:"雨の索引", author:"宮沢 澄", category:"文学", tags:["novel"], spineColor:"#ffb49b", size:"M"},

  // ビジネス
  {id:"B01", title:"最短で伸びる習慣", author:"佐藤 進", category:"ビジネス", tags:["habit"], spineColor:"#9bfffa", size:"M"},
  {id:"B02", title:"意思決定の型", author:"田中 拓", category:"ビジネス", tags:["decision"], spineColor:"#ffd19b", size:"M"},
  {id:"B03", title:"図解・戦略の骨", author:"山口 修", category:"ビジネス", tags:["strategy"], spineColor:"#baff9b", size:"M"},
  {id:"B04", title:"提案が通る資料術", author:"森田 奏", category:"ビジネス", tags:["docs"], spineColor:"#9bb2ff", size:"M"},
  {id:"B05", title:"プロダクト思考入門", author:"石井 慧", category:"ビジネス", tags:["product"], spineColor:"#ff9bd8", size:"M"},
  {id:"B06", title:"マーケの地図", author:"高橋 澪", category:"ビジネス", tags:["marketing"], spineColor:"#9bffb8", size:"M"},
  {id:"B07", title:"交渉の温度管理", author:"岡本 亮", category:"ビジネス", tags:["negotiation"], spineColor:"#ffcf9b", size:"M"},
  {id:"B08", title:"スモール起業の設計", author:"北川 恒一", category:"ビジネス", tags:["startup"], spineColor:"#c7ff9b", size:"M"},
  {id:"B09", title:"AI活用の現場", author:"藤原 渉", category:"ビジネス", tags:["ai"], spineColor:"#9bdcff", size:"M"},
  {id:"B10", title:"数字に強くなる", author:"木村 誠", category:"ビジネス", tags:["metrics"], spineColor:"#ff9b9b", size:"M"},

  // マンガ
  {id:"M01", title:"司書は走る①", author:"こまの", category:"マンガ", tags:["series","series:RUNLIB","volume:1"], spineColor:"#9bffb5", size:"S", seriesId:"RUNLIB", volume:1},
  {id:"M02", title:"司書は走る②", author:"こまの", category:"マンガ", tags:["series","series:RUNLIB","volume:2"], spineColor:"#9bffb5", size:"S", seriesId:"RUNLIB", volume:2},
  {id:"M03", title:"棚の守護者", author:"ななえ", category:"マンガ", tags:["action"], spineColor:"#ff9bf0", size:"S"},
  {id:"M04", title:"積読勇者", author:"しろまる", category:"マンガ", tags:["comedy"], spineColor:"#9bd2ff", size:"S"},
  {id:"M05", title:"紙の王国", author:"はるの", category:"マンガ", tags:["fantasy"], spineColor:"#ffd99b", size:"S"},
  {id:"M06", title:"図書室の怪談", author:"ゆうれい", category:"マンガ", tags:["horror"], spineColor:"#c59bff", size:"S"},
  {id:"M07", title:"本日の編集会議", author:"あおい", category:"マンガ", tags:["slice"], spineColor:"#9bfff2", size:"S"},
  {id:"M08", title:"背表紙ダンジョン", author:"いろは", category:"マンガ", tags:["game"], spineColor:"#ffb49b", size:"S"},
  {id:"M09", title:"マンガでわかる分類学", author:"分類兄さん", category:"マンガ", tags:["edu"], spineColor:"#baff9b", size:"S"},
  {id:"M10", title:"ペンとインクの戦争", author:"すみれ", category:"マンガ", tags:["drama"], spineColor:"#9bbcff", size:"S"},

  // 雑誌
  {id:"Z01", title:"月刊・図書館生活 1月号", author:"編集部", category:"雑誌", tags:["mag"], spineColor:"#ffd19b", size:"L"},
  {id:"Z02", title:"月刊・図書館生活 2月号", author:"編集部", category:"雑誌", tags:["mag"], spineColor:"#ffd19b", size:"L"},
  {id:"Z03", title:"デザインの棚", author:"編集部", category:"雑誌", tags:["design"], spineColor:"#9bdcff", size:"L"},
  {id:"Z04", title:"ゲームと物語", author:"編集部", category:"雑誌", tags:["game"], spineColor:"#ff9bd8", size:"L"},
  {id:"Z05", title:"旅と短編", author:"編集部", category:"雑誌", tags:["travel"], spineColor:"#b8ffcf", size:"L"},
  {id:"Z06", title:"料理のページ", author:"編集部", category:"雑誌", tags:["food"], spineColor:"#ffb49b", size:"L"},
  {id:"Z07", title:"科学の窓", author:"編集部", category:"雑誌", tags:["science"], spineColor:"#9bb2ff", size:"L"},
  {id:"Z08", title:"写真と光", author:"編集部", category:"雑誌", tags:["photo"], spineColor:"#9bffe9", size:"L"},
  {id:"Z09", title:"文芸季刊", author:"編集部", category:"雑誌", tags:["lit"], spineColor:"#c59bff", size:"L"},
  {id:"Z10", title:"ビジネス週報", author:"編集部", category:"雑誌", tags:["biz"], spineColor:"#c7ff9b", size:"L"},
];
