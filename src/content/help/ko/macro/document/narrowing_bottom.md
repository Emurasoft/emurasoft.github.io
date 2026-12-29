# NarrowingBottom 속성 (Document 개체)

좁히기(편집 가능 영역)의 아래쪽 위치(y축)를 검색하거나 설정합니다. 이 변수를 -1로 설정하면 좁히기가 해제됩니다. 값은 좁히기의 마지막 줄 다음 줄을 나타내는 0부터 시작하는 줄 번호입니다. 예를 들어 10은 좁히기가 문서의 10번째 줄에서 끝남을 의미합니다.

### \[JavaScript\]

```javascript
n = document.NarrowingBottom;
document.NarrowingBottom = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingBottom
document.NarrowingBottom = n
```

## 예시

### \[JavaScript\]

다음 예시는 처음 두 줄만 편집할 수 있게 합니다.

```javascript
document.NarrowingTop = 0;
document.NarrowingBottom = 2;
```

## 버전

EmEditor Professional 버전 14.6 이상에서 지원됩니다.
