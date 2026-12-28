# NarrowingTop 속성 (Document 개체)

좁히기(편집 가능 영역)의 위쪽 위치(y축)를 검색하거나 설정합니다. 이 변수를 -1로 설정하면 좁히기가 해제됩니다. 값은 좁히기의 첫 줄을 나타내는 0부터 시작하는 줄 번호입니다. 따라서 문서의 첫 번째 줄은 0입니다.

### \[JavaScript\]

```javascript
n = document.NarrowingTop;
document.NarrowingTop = n;
```

### \[VBScript\]

```vbscript
n = document.NarrowingTop
document.NarrowingTop = n
```

## 예시

### \[JavaScript\]

다음 예시는 줄 2부터 줄 3까지만 편집할 수 있게 합니다.

```javascript
document.NarrowingTop = 1;
document.NarrowingBottom = 3;
```

## 버전

EmEditor Professional 버전 14.6 이상에서 지원됩니다.
