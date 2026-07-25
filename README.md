# ZeroDev EIP-7702 + EIP-5792 Sample Wallet

MetaMask風のダークテーマウォレットUIで、ZeroDevのEIP-7702とEIP-5792機能をデモするWebアプリケーションです。

## 機能

### EIP-7702 — EOA → Smart Account Upgrade
- EOA（Externally Owned Account）をZeroDevのKernel v3.3スマートアカウントにアップグレード
- ガススポンサー付きのバッチトランザクション送信
- UserOperationのリアルタイムステータス表示

### EIP-5792 — wallet_sendCalls
- `wallet_sendCalls` に準拠したバッチトランザクション送信
- Capabilities API（atomicBatch, paymasterService, auxiliaryFunds）の表示
- 3つのトランザクションを1つのバッチで送信するデモ

## セットアップ

### 1. ZeroDev Dashboard の設定

1. [ZeroDev Dashboard](https://dashboard.zerodev.app) にアクセス
2. Sepolia テストネット用のプロジェクトを作成
3. **Gas Policies** で Gas Sponsorship を有効化
4. プロジェクトページから **RPC URL** をコピー

### 2. インストール & 起動

```bash
npm install
npm run dev
```

### 3. ウォレットの使い方

1. ブラウザで `http://localhost:5173` にアクセス
2. ZeroDev RPC URLを入力
3. プライベートキーを「ランダム生成」にして接続
4. **EIP-7702** セクションの「バッチ UserOp を送信」をクリック
5. **EIP-5792** セクションの「sendCalls を実行」をクリック
6. **Activity** セクションでトランザクションのステータスを確認

## 技術スタック

| 項目 | 選択 |
|------|------|
| フレームワーク | Vite + React + TypeScript |
| スタイリング | Vanilla CSS (Dark theme, Glassmorphism) |
| ブロックチェーン | viem + @zerodev/sdk v5.5.x |
| ネットワーク | Sepolia テストネット |
| Kernel | v3.3 (EntryPoint 0.7) |

## 参考リンク

- [ZeroDev Documentation](https://docs.zerodev.app/)
- [ZeroDev EIP-7702 Quickstart](https://docs.zerodev.app/get-started/eip-7702/quickstart)
- [EIP-7702 Specification](https://eips.ethereum.org/EIPS/eip-7702)
- [EIP-5792 Specification](https://eips.ethereum.org/EIPS/eip-5792)
- [ZeroDev Examples (GitHub)](https://github.com/zerodevapp/zerodev-examples)

## ⚠️ 注意事項

- このアプリケーションは**デモ用途のみ**です
- ブラウザ上でプライベートキーを扱うため、本番環境では使用しないでください
- Sepoliaテストネットのトークンには実際の価値はありません

## ライセンス

MIT
