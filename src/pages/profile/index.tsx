import { Component } from 'react'
import { View, Text, Image, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { AtIcon, AtDivider } from 'taro-ui'
import { mockListings, mockUser } from '../../data/mockData'
import { Listing } from '../../types/listing'
import { getFavorites } from '../../utils/storage'
import './index.scss'

interface State {
  userId: string
  userName: string
  favoriteListings: Listing[]
}

export default class ProfilePage extends Component<{}, State> {
  state: State = {
    userId: mockUser.id,
    userName: mockUser.name,
    favoriteListings: []
  }

  componentDidShow() {
    this.loadFavorites()
  }

  loadFavorites = () => {
    const favoriteIds = getFavorites()
    const favoriteListings = mockListings.filter(listing => 
      favoriteIds.includes(listing.id)
    )
    this.setState({ favoriteListings })
  }

  handleListingClick = (id: string) => {
    Taro.navigateTo({
      url: `/pages/listing-detail/index?id=${id}`
    })
  }

  render() {
    const { userId, userName, favoriteListings } = this.state

    return (
      <View className='profile-page'>
        <ScrollView scrollY className='profile-scroll'>
          {/* User Info Card */}
          <View className='user-card'>
            <View className='user-avatar'>
              <AtIcon value='user' size='60' color='#fff' />
            </View>
            <View className='user-info'>
              <Text className='user-name'>{userName}</Text>
              <Text className='user-id'>ID: {userId}</Text>
            </View>
          </View>

          {/* Stats */}
          <View className='stats-section'>
            <View className='stat-item'>
              <Text className='stat-value'>{favoriteListings.length}</Text>
              <Text className='stat-label'>收藏</Text>
            </View>
            <View className='stat-divider'></View>
            <View className='stat-item'>
              <Text className='stat-value'>0</Text>
              <Text className='stat-label'>浏览记录</Text>
            </View>
            <View className='stat-divider'></View>
            <View className='stat-item'>
              <Text className='stat-value'>0</Text>
              <Text className='stat-label'>我的发布</Text>
            </View>
          </View>

          {/* Favorites Section */}
          <View className='favorites-section'>
            <View className='section-header'>
              <AtIcon value='heart-2' size='24' color='#ff4d4f' />
              <Text className='section-title'>我的收藏</Text>
            </View>

            {favoriteListings.length === 0 ? (
              <View className='empty-state'>
                <AtIcon value='heart' size='80' color='#ddd' />
                <Text className='empty-text'>还没有收藏任何房源</Text>
                <Text className='empty-subtext'>去房源页面浏览并收藏喜欢的房源吧</Text>
              </View>
            ) : (
              <View className='favorites-list'>
                {favoriteListings.map(listing => (
                  <View 
                    key={listing.id}
                    className='favorite-item'
                    onClick={() => this.handleListingClick(listing.id)}
                  >
                    <Image 
                      src={listing.photos[0]}
                      className='favorite-image'
                      mode='aspectFill'
                    />
                    <View className='favorite-content'>
                      <Text className='favorite-title'>{listing.title}</Text>
                      <View className='favorite-info'>
                        <AtIcon value='map-pin' size='14' color='#999' />
                        <Text className='favorite-location'>
                          {listing.region} · {listing.nearestMRT}
                        </Text>
                      </View>
                      <View className='favorite-footer'>
                        <View className='favorite-price'>
                          <Text className='price-amount'>${listing.monthlyRent}</Text>
                          <Text className='price-unit'>/月</Text>
                        </View>
                        <View className='favorite-type'>{listing.houseType}</View>
                      </View>
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>

          {/* Settings Section */}
          <View className='settings-section'>
            <View className='section-header'>
              <AtIcon value='settings' size='24' color='#6190E8' />
              <Text className='section-title'>设置</Text>
            </View>

            <View className='setting-item'>
              <View className='setting-left'>
                <AtIcon value='bell' size='20' color='#666' />
                <Text className='setting-text'>通知设置</Text>
              </View>
              <AtIcon value='chevron-right' size='20' color='#ccc' />
            </View>

            <View className='setting-item'>
              <View className='setting-left'>
                <AtIcon value='lock' size='20' color='#666' />
                <Text className='setting-text'>隐私设置</Text>
              </View>
              <AtIcon value='chevron-right' size='20' color='#ccc' />
            </View>

            <View className='setting-item'>
              <View className='setting-left'>
                <AtIcon value='help' size='20' color='#666' />
                <Text className='setting-text'>帮助与反馈</Text>
              </View>
              <AtIcon value='chevron-right' size='20' color='#ccc' />
            </View>

            <View className='setting-item'>
              <View className='setting-left'>
                <AtIcon value='file-generic' size='20' color='#666' />
                <Text className='setting-text'>关于我们</Text>
              </View>
              <AtIcon value='chevron-right' size='20' color='#ccc' />
            </View>
          </View>
        </ScrollView>
      </View>
    )
  }
}

