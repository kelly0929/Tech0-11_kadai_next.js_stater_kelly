'use client';
  // ReactのuseStateフックをインポート
import { useState } from 'react';

  // ホームコンポーネントの定義
export default function Home() {
  // useStateを使った値（状態）管理
  const [getMessage, setGetMessage] = useState('');
  // 数値を2倍にする用のuseState関数
  const [multiplyNumber, setMultiplyNumber] = useState('');
  // 結果表示用のuseState関数
  const [multiplyResult, setMultiplyResult] = useState('');
  // POSTリクエスト用のuseState関数
  const [postMessage, setPostMessage] = useState('');
  // POSTリクエスト結果表示用のuseState関数
  const [postResult, setPostResult] = useState('');
  // Must課題②:割り算用のuseState関数を追加
  const [divideNumber, setDivideNumber] = useState('');
  const [divideResult, setDivideResult] = useState('');

  // Want課題①:文字列カウント用のuseStateを追加
  // 入力用の状態
  const [countInput, setCountInput] = useState('');
  // カウント結果表示用の状態
  const [countResult, setCountResult] = useState('');


  // FastAPIのエンドポイント設定
  const handleGetRequest = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/hello');
      const data = await response.json();
      setGetMessage(data.message);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // 数値を2倍にするリクエストを送信する関数
  const handleMultiplyRequest = async () => {
    try {
      const response = await fetch(`http://localhost:8000/api/multiply/${multiplyNumber}`);
      const data = await response.json();
      setMultiplyResult(data.doubled_value.toString());
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // Must課題②:割り算用の関数追加
  // handleMultiplyRequest と同じパターンで実装
  // ただし divideMessage, setDivideMessage, /api/divide/ に変更
const handleDivideRequest = async () => {
  try {
    const response = await fetch(`http://localhost:8000/api/divide/${divideNumber}`);
    const data = await response.json();
    setDivideResult(data.divided_value.toString());
  } catch (error) {
    console.error('Error:', error);
  }
};

// Want課題①:文字列カウント用の関数を追加
const handleCountRequest = async () => {
  try {
    const response = await fetch(`http://localhost:8000/api/count/${countInput}`);
    const data = await response.json();
    setCountResult(data.text_length);  // ← countResultに結果を格納
  } catch (error) {
    console.error('Error:', error);
  }
};

// POSTリクエストを送信する関数(echoエンドポイント)
  const handlePostRequest = async () => {
    try {
      const response = await fetch('http://localhost:8000/api/echo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: postMessage }),
      });
      const data = await response.json();
      setPostResult(data.message);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  // ユーザーインターフェースの構築
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Next.jsとFastAPIの連携アプリ</h1>
      <div className="space-y-8">
        {/* GETリクエスト */}

        {/* Must課題①-2:
          　・変更前：サーバーからのGET応答: Hello World by FastAPI
          　・変更後：サーバーからのGET応答: Hello レゴ（自身の氏名）*/}
        <section>
          <h2 className="text-xl font-bold mb-4">GETリクエストを送信</h2>
          <button
            onClick={handleGetRequest}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            GETリクエストを送信
          </button>
          {getMessage && (
            <p className="mt-2">サーバーからのGET応答: {getMessage}</p>
          )}
        </section>

        {/* 数値を2倍にするリクエスト */}
        <section>
          <h2 className="text-xl font-bold mb-4">数値を2倍にするリクエストを送信</h2>
          <div className="flex gap-2">
            <input
              type="number"
              value={multiplyNumber}
              onChange={(e) => setMultiplyNumber(e.target.value)}
              className="border rounded px-2 py-1"
            />
            <button
              onClick={handleMultiplyRequest}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              送信
            </button>
          </div>
          {multiplyResult && (
            <p className="mt-2">FastAPIからの応答: {multiplyResult}</p>
          )}
        </section>

        {/* Must課題②-2:
          上記の「数値を2倍にするリクエストを送信」を参考に、「数値を2で割るリクエストを送信」を作成してください
          「Must課題②-1で作成したエンドポイント(app.py)」へリクエストを送り、2で割った数値を受け取り、表示するようにしてください
          なお、上段にuseState関数を追加し、「数値を半分にするリクエストを送信」を押した後に、レスポンスが表示されるようにしてください
        {/*【注意！】この課題は生成AIを使わずにトライください！（上記の既存関数をアレンジして呼び出してください）*/}
        <section>
          <h2 className="text-xl font-bold mb-4">数値を2で割るリクエストを送信</h2>
          <div className="flex gap-2">
            <input
              type="number"
              value={divideNumber}
              onChange={(e) => setDivideNumber(e.target.value)}
              className="border rounded px-2 py-1"
            />
            <button
              onClick={handleDivideRequest}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              送信
            </button>
          </div>
          {divideResult && (
            <p className="mt-2">FastAPIからの応答: {divideResult}</p>
          )}
        </section>

        {/* POSTリクエスト */}
        <section>
          <h2 className="text-xl font-bold mb-4">POSTリクエストを送信</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={postMessage}
              onChange={(e) => setPostMessage(e.target.value)}
              className="border rounded px-2 py-1"
            />
            <button
              onClick={handlePostRequest}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              送信
            </button>
          </div>
          {postResult && (
            <p className="mt-2">FastAPIからのPOST応答: {postResult}</p>
          )}
        </section>

        {/* Want課題①-2:
          「文字数をカウントするリクエストを送信」を作成してください
          app.pyの「Want課題①-1で自作したエンドポイント」へリクエストを送り、文字数を受け取り、表示するようにしてください
          useState関数を追加し、「文字数をカウントするリクエストを送信」を押した後にレスポンスが表示されるようにしてください
        {/*【注意！】この課題は生成AIを使わずにトライください！（上記の既存関数をアレンジして呼び出してください）*/}
        <section>
          <h2 className="text-xl font-bold mb-4">文字数をカウントするリクエストを送信</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={countInput}  // ← countInputを使用
              onChange={(e) => setCountInput(e.target.value)}  // ← setCountInputを使用
              className="border rounded px-2 py-1"
            />
            <button
              onClick={handleCountRequest}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
            >
              送信
            </button>
          </div>
          {countResult && (
            <p className="mt-2">FastAPIからの文字数カウント応答: {countResult}文字</p>
          )}
        </section>

      </div>
    </div>
  );
}