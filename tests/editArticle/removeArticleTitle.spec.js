import { test } from '@playwright/test';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { createNewArticle } from '../../src/ui/actions/article/createNewArticle';
import { ViewArticlePage } from '../../src/ui/pages/article/ViewArticlePage';
import { EditArticlePage } from '../../src/ui/pages/article/EditArticlePage';
import { TITLE_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';

let viewArticlePage;
let editArticlePage;
let article;

test.beforeEach(async ({ page }) => {
  viewArticlePage = new ViewArticlePage(page);
  editArticlePage = new EditArticlePage(page);
  article = generateNewArticleData();

  await signUpUser(page, generateNewUserData());
  await createNewArticle(page, article);
});

test('Remove an article title for the existing article', async () => {
  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the current title', async () => {
    await editArticlePage.assertTitleFieldHasValue(article.title);
  });

  await test.step('Clear the title', async () => {
    await editArticlePage.fillTitleField('');
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Check the empty title error is shown', async () => {
    await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
  });
});
