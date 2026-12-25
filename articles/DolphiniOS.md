---
title: "iPhoneでWii・ゲームキューブを遊ぶ方法｜DolphiniOSの入れ方とJIT対応状況【2026年】"
date: "2025-12-09"
dateModified: "2026-12-25T02:16:41.847Z"
image: "https://placehold.co/1280x720/5e27cd/FFFFFF?text=DolphiniOS+on+iPhone+2025"
category: "iPhone活用術"
categoryColor: "blue"
description: "iPhoneのWii・ゲームキューブエミュレーターDolphiniOSの入れ方を解説。AltStore ClassicとSideStoreの違い、iOS 26以降のJIT、必要な機種・ベータ版・動作が重いときの確認順をまとめました。"
tags: ["iPhone", "エミュレーター", "DolphiniOS", "Wii", "GameCube", "サイドローディング"]
---

iPhoneでWiiやゲームキューブ（GC）のソフトを動かすなら、候補になるのが**DolphiniOS**です。脱獄しなくても導入できますが、App Storeからインストールできるアプリではありません。**アプリを入れることと、JITを有効にして快適に動かすことは別**です。

2026年12月時点では、古い手順にあるAltServerだけで最新のiOSでもJITが使える、という説明をそのまま信じるのはおすすめできません。iOSのバージョン、端末のチップ、DolphiniOSの配布版を確認してから進みましょう。

## まず結論：どのiPhone・iOSで使える？

| 確認項目 | 内容 |
| --- | --- |
| 対応機種の目安 | 開発元の案内ではA9以降、iOS/iPadOS 14以降 |
| 推奨メモリ | 4GB以上。実際の速度はゲーム・端末によって異なる |
| 導入方法 | SideStoreまたはAltStore Classicなど |
| App Store / AltStore PAL | DolphiniOSは非対応 |
| JIT | OSと端末によって条件が異なる。最新版の対応情報を確認 |
| ゲームデータ | 利用権限のあるデータを自分で用意する |

特に、対応機種と快適に遊べる機種は同じではありません。新しい端末でもJITが使えなければ速度が足りない場合があります。[開発元の対応機種案内](https://dolphinios.oatmealdome.me/faq/)も確認しましょう。

## JITって何？ なぜ必要なの？

WiiやゲームキューブとiPhoneは、CPUが理解する命令の形式が違います。エミュレーターがその命令を変換して動かす際、処理を速くする仕組みの一つがJIT（Just-In-Time）です。

- JITなし：命令を順次解釈するため、処理が追いつかず音や映像が途切れる場合があります。
- JITあり：変換を効率化し、より速く動作できる可能性があります。

iOSではアプリが通常その仕組みを使うことはできません。ベータ版のDolphiniOSには「No JIT Mode」もありますが、開発元は動作速度が大幅に低くなると説明しています。起動できたからといって、すべてのタイトルを快適に遊べるわけではありません。

## iOS 26・27でDolphiniOSは使える？

ここが旧版の導入記事から変わった重要なポイントです。開発元の2026年6月16日の5.0.0b6リリースでは、iOS 26.6とiOS 27ベータ向けのJIT対応が案内されています。GitHubの更新情報には、iOS 27ベータのA13・A14・M1端末での修正も記載されています。

| 環境 | 確認すること |
| --- | --- |
| iOS 14〜18系 | DolphiniOSの対応版と、そのOSで利用できるJITの方法 |
| iOS 26系 | 対応ベータ版、StikDebugの対応条件（2.3.0以上の案内） |
| iOS 26.6 | 5.0.0b6の更新情報を確認 |
| iOS 27系 | 一部のベータ環境での対応が告知済み。正式版・全端末の動作保証ではない |

**iOS 27ベータに関する記載を、現行のすべてのiOS 27環境で動く保証だと読み替えないでください。** SideStore側の案内にも対応アプリ・OSの制約があるため、自分のOSで使える方法を開発元とSideStore両方で確認しましょう。

- [DolphiniOS公式のベータ版案内](https://dolphinios.oatmealdome.me/beta/)
- [開発元のGitHubリリース](https://github.com/OatmealDome/dolphin-ios/releases)
- [DolphiniOS公式のJIT案内](https://dolphinios.oatmealdome.me/jit-help/)
- [SideStoreのJIT対応案内](https://docs.sidestore.io/docs/advanced/jit)

## DolphiniOSの入れ方：AltStore ClassicとSideStore

開発元はSideStoreまたはAltStore Classic経由の導入を案内しています。名前が似ていますが、**AltStore ClassicとAltStore PALは別のサービス**です。DolphiniOSの入手先は公式の配布ページを使ってください。

### 手順1：対応端末と配布版を確認

「設定 → 一般 → 情報」でiOSのバージョンを確認し、[DolphiniOSの配布ページ](https://dolphinios.oatmealdome.me/download/)と[ベータ版ページ](https://dolphinios.oatmealdome.me/beta/)を見比べます。安定版は古い場合があります。新機能を含むベータ版は不具合もあり得るため、OSの対応情報を確認して選びましょう。

### 手順2：SideStoreまたはAltStore Classicを準備

[SideStore公式](https://sidestore.io/)または[AltStore公式](https://altstore.io/)から、それぞれの最新の導入手順に従います。PC・Macや接続ケーブル、端末との初期設定が必要になる場合があります。別サービスの古い手順をまねるのではなく、選んだサービスの案内を優先しましょう。

### 手順3：DolphiniOSの公式配布元を追加する

1. SideStoreまたはAltStore Classicの「Browse」を開く。
2. 「Sources」から、開発元OatmealDomeの公式ソースを追加する。
3. 目的のDolphiniOS（安定版かベータ版）を選び、対応条件と配布元を確認してインストールする。

非公式な改変IPAや、提供元が分からない配布ページは避けましょう。利用するOSと配布版によっては、アプリの初回起動に端末側の準備が必要になります。表示された案内と公式サポートを参照してください。

## 「Waiting for JIT」と出て先へ進まないとき

これは、アプリがJITを利用できる状態になっていないことを示しています。アプリ自体が入っても、JITに対応する準備ができていないとここで止まることがあります。

まずは以下の順番で確認します。

1. 自分のiOSのバージョンと機種。
2. DolphiniOSの版（古い安定版と新しいベータ版を区別）。
3. 開発元のJIT案内で指定されるツールの対応バージョン。
4. SideStoreなど、利用中の導入方法の公式案内に従って接続・設定が完了しているか。

旧版で紹介されているAltJITの方法は、すべてのOSとWindows/Macで同じように使えるとは限りません。例えば[AltStore公式のAltJIT案内](https://faq.altstore.io/altstore-classic/enabling-jit/altjit)はiOS 17でMacが必要と説明しています。新しいiOSではデバッガを使う対応方法にも制約があります。エラーが続いた場合は、端末の安全設定を無理に変更するのではなく、公式の対応更新を待つ選択肢もあります。

## ゲームを追加する方法

DolphiniOSはゲームソフトを同梱していません。自分が適法に利用できるゲームデータだけを用意してください。第三者が無断で配布するゲームファイルを入手・利用しないようにしましょう。

準備した対応ファイルは、iPhoneのファイルアプリからDolphiniOSのSoftwareフォルダへ配置する方法が開発元FAQに載っています。アプリを開いてソフト一覧の表示を確認してください。配布版によってインポートの画面や保存場所が異なる場合があるので、最新版の説明に従いましょう。

## 重い・音が割れるときの設定の考え方

最新iPhoneだから4Kでも必ず快適、というわけではありません。まずは標準の画質で正常に動くかを確認し、画質を上げるのは安定してから。ゲームや機種によっては設定を上げるほど遅くなります。

| 症状 | 先に確認すること |
| --- | --- |
| ゲーム開始前にJIT待ち | JITの対応環境とアプリの版 |
| 音が途切れる、映像が遅い | 解像度を抑え、端末の発熱や他アプリを確認 |
| デュアルコア有効で遅くなった | 開発元FAQでは一部機種で無効化を試すよう案内 |
| タッチ操作が難しい | 対応するBluetoothコントローラーと割り当て |

コントローラーがiPhoneに表示されない場合は、[iPhoneでゲームコントローラーがつながらないときの確認手順](./iphone-game-controller-not-working.html)へ。WiiリモコンはiOS/iPadOSに接続できないと開発元FAQで案内されています。

## よくある質問

### PCなしでも遊べる？

初期導入やJITの準備にPCが必要な場合があるため、「スマホだけで必ず完結」とは言えません。初期設定を終えたあとも、OS・アプリ・端末によって利用条件が異なります。

### 7日でアプリが開かなくなった場合は？

無料のAppleアカウントでAltStore Classicなどを利用する場合、署名の有効期間が短いことがあります。利用している配布方法の公式更新手順を確認してください。更新前にはゲーム内のセーブデータを保存しておきましょう。DolphiniOSでは古いバージョンのステートセーブが新しいバージョンで読み込めなくなる場合もあります。

### Wiiとゲームキューブのどちらを選べばいい？

目的のソフト、端末性能、操作方法で判断しましょう。DolphiniOSはWiiとゲームキューブの両方に対応していますが、ゲームごとの性能や互換性は同じではありません。迷ったら[機種・発熱・コントローラーから考えるWii/GC環境の選び方](./iphone-wii-gamecube-2026.html)も参考になります。

## まとめ

iPhoneでWiiやゲームキューブを遊ぶなら、まずDolphiniOSの対応版とJITの条件を確かめることが最優先です。開発元の最新版を利用し、画質を上げるより先に安定した動作を確認しましょう。古い手順や非公式のダウンロード先に飛びつかず、適法に利用できるゲームデータで楽しんでください。

参考：[DolphiniOS公式サイト](https://dolphinios.oatmealdome.me/)、[公式ダウンロード](https://dolphinios.oatmealdome.me/download/)、[FAQ](https://dolphinios.oatmealdome.me/faq/)、[AltStore ClassicのAltJIT案内](https://faq.altstore.io/altstore-classic/enabling-jit/altjit)、[SideStore JIT](https://docs.sidestore.io/docs/advanced/jit)。
