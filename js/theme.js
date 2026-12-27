(function () {
  'use strict';
  var TD = window.TD;
  var BAR = {
    id: 'bar',
    ready: true,
    label: 'ボドゲバー',
    title: 'ボドゲバーてんてこまい',
    shopShort: 'ボドゲバー',
    shopSign: 'BOARD GAME BAR',
    modeEasy: 'ゆったり平日のボドゲバー',
    modeBusy: 'いそがし華金休日のボドゲバー',
    modeSub: 'のボドゲバー',
    rankTop: 'ボドゲバーの看板店員',
    bigDay: 'ボドゲバー大繁盛の日！',
    champLabel: 'BAR',
    hero: {
      name: 'マスター',
      sign: 'マスター',
      angry: 'あずき、すねちゃった…'
    },
    giftNames: {
      lo: '温泉まんじゅう',
      hi: '限定版ボドゲ'
    },
    giftArt: 'bar',
    pets: 'kanban',
    petSfx: 'nya',
    keySuffix: '',
    dishName: '皿洗い',
    otoshiName: 'お通し',
    dogA: {
      key: 'kom',
      name: 'こむぎ'
    },
    dogB: {
      key: 'azuki',
      name: 'あずき'
    },
    menuHug: 'あずきだっこ',
    menuFeed: 'こむぎえさ',
    hugHow: [
      'あずきを指でなでなでしてあげよう',
      '（パソコンはクリックでもOK）'
    ],
    hugPrompt: 'あずきをなでて！',
    hugOk: 'あずき、ごろごろ！',
    feedOk: 'こむぎ、大よろこび！',
    uiColors: {
      bg: '#1c130c',
      hud: '#140d08',
      line: '#e8a850',
      cards: '#2a1c12',
      slot: '#6a5038',
      cook: '#2b1e14',
      grid: 'rgba(255,224,176,0.07)',
      arch: 'rgba(0,0,0,0)',
      leaf: 'rgba(0,0,0,0)'
    },
    songs: null,
    menuOff: [],
    art: {}
  };
  TD.THEMES = { bar: BAR };
  TD.T = BAR;
  TD.setTheme = function () {
    return false;
  };
  TD.themeArt = function (name, fallback) {
    var f = TD.T.art && TD.T.art[name];
    return f ? f(fallback) : fallback;
  };
  TD.buildThemePick = function () {
  };
}());
