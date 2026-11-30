/**
 * loadArticles がBotのメタデータ・添付ファイルを検証し、React用に変換した記事。
 * 元のarticle.jsonとは異なり、表示に必要なデータを同梱し、一覧表示に使う。
 */
export interface Article {
  id: string;
  /** 検証済みのYYYY-MM-DD形式。日付順の文字列比較による公開判定に使用する。 */
  date: string;
  title: string;
  author: string;
  /** PNGを埋め込んだdata URL。元のファイルパスはブラウザへ渡さない。 */
  icon: string;
  /** 改行を保持してテキストとして表示する概要。 */
  abstract: string;
  type: "pdf" | "external";
  /** 外部記事のみ検証済みのHTTPS URLを持ち、それ以外はnull。 */
  url: string | null;
}
