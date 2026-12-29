# MemorySize 속성 (Document 개체)

문서의 큰 청크당 최대 메모리 크기를 검색하거나 설정합니다. 값은 비트 수로, n은 2의 n제곱 바이트를 의미하며 16에서 31까지입니다. 기본값은 **사용자 지정** 대화 상자의 [**고급** 페이지](../../dlg/customize/advanced/index)에 있는 **메모리 크기** 텍스트 상자에서 지정할 수 있습니다. 속성 getter(n = document.MemorySize)는 항상 성공하지만, 문서가 이미 지정한 크기보다 큰 메모리를 사용하고 있으면 setter(document.MemorySize = n)가 예외를 발생시킬 수 있습니다.

### \[JavaScript\]

```javascript
n = document.MemorySize;
document.MemorySize = n;
```

### \[VBScript\]

```vbscript
n = document.MemorySize
document.MemorySize = n
```

## 예시

### \[JavaScript\]

다음 예시는 메모리 청크의 크기를 바이트 단위로 표시합니다.

```javascript
alert( Math.pow( 2, document.MemorySize ) );
```

## 버전

EmEditor Professional 버전 17.8 이상에서 지원됩니다.
