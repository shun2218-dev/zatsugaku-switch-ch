-- 1つのブラウザ（visitor）につき、1記事に1回まで
CREATE TABLE likes (
  video_id TEXT NOT NULL,
  visitor TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (video_id, visitor)
) WITHOUT ROWID;
