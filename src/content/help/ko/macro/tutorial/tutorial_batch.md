# 여러 단어를 한 번에 바꾸기 (튜토리얼)

[`BatchReplace` 메서드](../selection/batch_replace)는 두 개 이상의 단어를 한 번에 바꿉니다. 각 쌍을 [`Filters` 컬렉션](../filters/index)에 추가합니다.

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = document.selection.BatchReplace( fs, eeReplaceAll );
status = n + "개의 단어를 바꾸었습니다.";
```

**실행 취소** 한 번으로 모든 변경 내용을 되돌릴 수 있습니다.

## 쌍마다 옵션을 지정하려면

[`AddReplace`](../filters/add_replace)의 세 번째 매개 변수에 해당 쌍의 옵션을 지정합니다. 다음 매크로는 첫 번째 쌍에서 대/소문자를 구분하고 두 번째 쌍에서 정규식을 사용합니다.

```javascript
fs = editor.filters;
fs.AddReplace( "IT", "ICT", eeFindReplaceCase | eeFindReplaceOnlyWord );
fs.AddReplace( "(\\d+)/(\\d+)/(\\d+)", "\\3-\\1-\\2", eeFindReplaceRegExp );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 두 단어를 서로 바꾸려면

기본적으로 EmEditor는 문서 전체에서 첫 번째 쌍을 바꾼 다음 두 번째 쌍을 바꾸는 식으로 차례로 처리합니다. 두 단어를 서로 바꾸려면 모든 쌍을 동시에 처리해야 합니다. `eeExFindMulti`를 추가하십시오.

```javascript
fs = editor.filters;
fs.AddReplace( "left", "right" );
fs.AddReplace( "right", "left" );
document.selection.BatchReplace( fs, eeReplaceAll, eeExFindMulti );
```

[일괄 모두 바꾸기와 대량 모두 바꾸기의 차이점](../../howto/search/batch_vs_bulk)을 참조하십시오.

## 파일에 있는 목록을 사용하려면

단어가 많으면 텍스트 파일에 씁니다. 각 줄에 단어, 탭, 새 단어를 차례로 씁니다. 매크로에는 파일의 경로만 지정하면 됩니다.

```javascript
fs = editor.filters;
fs.AddReplace( "C:\\Test\\words.txt", "", 0, eeExFindLinkFile );
document.selection.BatchReplace( fs, eeReplaceAll );
```

## 여러 파일에서 단어를 바꾸려면

같은 컬렉션을 [`BatchReplaceInFiles` 메서드](../editor/editor_batchreplaceinfiles)에 사용합니다.

```javascript
fs = editor.filters;
fs.AddReplace( "colour", "color" );
fs.AddReplace( "centre", "center" );
n = editor.BatchReplaceInFiles( fs, "C:\\Test\\*.txt", eeReplaceBackup, 0, "", "C:\\Backup" );
alert( n );
```

`eeReplaceBackup`을 지정하면 EmEditor가 원본 파일을 백업 폴더에 저장합니다.

## 참조

- [여러 단어를 한 번에 찾거나 바꾸려면](../../howto/search/search_batch)
- [파일 내 바꾸기 (튜토리얼)](tutorial_replace_in_files)
