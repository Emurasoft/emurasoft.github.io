# Japanese Shift JIS로 다시로드 명령

## 요약

Japanese Shift JIS 인코딩을 사용하여 현재 파일을 다시로드 합니다.

## 설명

이 명령은 Japanese Shift JIS 인코딩을 사용하여 현재 파일을 다시로드 합니다. 엠에디터 내에서 문서가 변경 되었다면, "변경 내용을 취소하시겠습니까?"라는 확인 메시지가 나타납니다.
**예** 를 선택하면 변경 사항이 저장되지 않고 취소되며 새로운 내용을 다시 로드합니다. **아니오** 를 선택하면 다시 로드 하는것을 중단하고 그 문서를 계속하여
편집할수 있도록 합니다.

이 명령은 엠에디터의 이전 버전과의 호환성을 위해 유지되고 있습니다. 이 명령을 대신하여 [**인코딩하여 다시 로드 (여러 항목)** 명령](file_reload_defined) 을
사용할 수 있고 Japanese Shift JIS를 지정할수 있습니다.

## 실행하는 방법

- 기본 메뉴: **파일** \> **다시 로드** \> **Japanese Shift JIS**
- [모든 명령](../tools/all_commands): **파일** \> **다시 로드** \> **Japanese Shift JIS**
- 도구 모음: 없음
- 상태 표시줄: 없음
- 기본 바로 가기 키: 없음

## 플러그인 명령 ID

```
EEID_FILE_RELOAD_932 (4263)
```

## 매크로

## \[JavaScript\]

```javascript
editor.ExecuteCommandByID(4263);
```

## \[VBScript\]

```vbscript
editor.ExecuteCommandByID 4263
```
