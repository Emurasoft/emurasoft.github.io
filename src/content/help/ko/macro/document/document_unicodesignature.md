# UnicodeSignature 속성 (Document 개체)

EmEditor가 다음에 문서를 저장할 때 유니코드 서명(BOM)을 추가할지 여부를 나타내는 플래그를 검색하거나 설정합니다.

### \[JavaScript\]

```javascript
bUnicodeSignature = document.UnicodeSignature;
document.UnicodeSignature = bUnicodeSignature;
```

### \[VBScript\]

```vbscript
bUnicodeSignature = document.UnicodeSignature
document.UnicodeSignature = bUnicodeSignature
```

## 예시

### \[JavaScript\]

다음 예시는 UTF-8 문서에 서명(BOM)을 추가합니다.

```javascript
if( document.Encoding == eeEncodingUTF8 ) {
	document.UnicodeSignature = true;
}
```

## 버전

EmEditor Professional 버전 4.00 이상에서 지원됩니다.
