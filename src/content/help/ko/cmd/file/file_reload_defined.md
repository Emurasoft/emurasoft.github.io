# 다시 로드할 인코딩 목록 명령

## 요약

지정한 인코딩으로 현재 파일을 다시 로드합니다 (여러 항목).

## 설명

이 명령은 여러 메뉴 항목으로 구성됩니다. 미리 정의된 인코딩 중에서 선택할 수 있습니다. 이 명령은 지정한 인코딩을 사용하여 현재 열려 있는 파일을 디스크에서 다시 로드합니다. EmEditor에서 문서가 변경되었으면 "변경 내용을 취소하시겠습니까?"라는 메시지가 나타납니다. **예**를 선택하면 변경 내용을 저장하지 않고 버린 다음 새 내용을 다시 로드합니다. **아니요**를 선택하면 다시 로드를 중단하고 문서를 계속 편집할 수 있습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **다시 로드** \> **(인코딩)**
- [모든 명령](../tools/all_commands): **파일** \> **다시 로드** \> **(인코딩)**
- 도구 모음: ![다시 로드 버튼](../../images/reload.webp) (화살표 부분) - (인코딩)
- 상태 표시줄: 인코딩 더블 클릭 - (인코딩)
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
From EEID_FILE_RELOAD_DEFINED through EEID_FILE_RELOAD_DEFINED + 255 (from 6656 through 6656 + 255)
```

## 매크로

### \[JavaScript\]

```javascript
editor.ExecuteCommandByID(6656 + i);  // i is an integer from 0 through 255
```

### \[VBScript\]

```vbscript
editor.ExecuteCommandByID 6656 + i  ' i is an integer from 0 through 255
```
