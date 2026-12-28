import { Button } from '@base-ui/react'
import React from 'react'
import {FaHeart} from 'react-icons/fa'

function FavoriteToggleButton() {
  return (
    <Button size='icon' variant='outline' className='p-2 cursor-pointer'>
      <FaHeart/>
    </Button>
  )
}

export default FavoriteToggleButton