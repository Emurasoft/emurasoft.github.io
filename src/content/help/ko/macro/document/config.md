# Config 속성 (Document 개체)

[`Config` 개체](../config/index)를 검색합니다.

### \[JavaScript\]

```javascript
cfg = document.Config;
```

### \[VBScript\]

```vbscript
Set cfg = document.Config
```

## 참고

이 속성은 활성 문서의 구성을 검색합니다.

## 예시

### \[JavaScript\]

다음 예시는 현재 구성의 탭 크기를 4로 설정하고 구성을 저장합니다.

```javascript
cfg = document.Config;
cfg.Indent.TabColumns = 4;
cfg.Save();
```

## 버전

EmEditor Professional 버전 7.00 이상에서 지원됩니다.
